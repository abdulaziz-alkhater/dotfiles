// OpenCode V2 port of opencode-kimi-subscription 0.1.0 (MIT).
// Original project: https://github.com/t94j0/opencode-kimi-subscription
import { Model, Plugin, Provider } from "@opencode/plugin";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import {
  DEFAULT_OUTPUT_LIMIT,
  RefreshError,
  classifyPollResponse,
  errorMessage,
  isValidModelCache,
  toAuth,
} from "./internal.js";

const PROVIDER = "kimi-code";
const METHOD = "oauth";
const stripTrailingSlashes = (url) => url.replace(/\/+$/, "");
const OAUTH_HOST = stripTrailingSlashes(
  process.env.KIMI_CODE_OAUTH_HOST || process.env.KIMI_OAUTH_HOST || "https://auth.kimi.com",
);
const API_BASE = stripTrailingSlashes(process.env.KIMI_CODE_BASE_URL || "https://api.kimi.com/coding/v1");
const CLIENT_ID = "17e5f671-d194-4dfb-9706-5516cb48c098";
const DEVICE_GRANT = "urn:ietf:params:oauth:grant-type:device_code";
const LOGIN_TIMEOUT_MS = 900_000;
const FETCH_TIMEOUT_MS = 30_000;
const CACHE_FILE =
  process.env.KIMI_SUBSCRIPTION_CACHE ||
  join(process.env.XDG_CACHE_HOME || join(homedir(), ".cache"), "opencode-kimi-subscription", "models.json");
const MODEL_TTL_MS = 6 * 60 * 60 * 1000;

const STATIC_MODELS = [
  {
    id: "k3",
    display_name: "Kimi K3",
    context_length: 1_048_576,
    supports_reasoning: true,
    supports_tool_use: true,
  },
  {
    id: "kimi-for-coding",
    display_name: "Kimi K2.7 Coding",
    context_length: 262_144,
    supports_reasoning: true,
    supports_tool_use: true,
  },
  {
    id: "kimi-for-coding-highspeed",
    display_name: "Kimi K2.7 Coding Highspeed",
    context_length: 262_144,
    supports_reasoning: true,
    supports_tool_use: true,
  },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function postForm(path, params) {
  const response = await fetch(`${OAUTH_HOST}${path}`, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: new URLSearchParams(params),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  const data = await response.json().catch(() => ({}));
  return { status: response.status, data };
}

async function requestDeviceCode() {
  const { status, data } = await postForm("/api/oauth/device_authorization", { client_id: CLIENT_ID });
  if (status !== 200 || !data.device_code) throw new Error(`Device authorization failed (HTTP ${status})`);
  return data;
}

async function pollOnce(deviceCode) {
  const { status, data } = await postForm("/api/oauth/token", {
    client_id: CLIENT_ID,
    device_code: deviceCode,
    grant_type: DEVICE_GRANT,
  });
  return classifyPollResponse(status, data);
}

async function refreshToken(refresh) {
  const { status, data } = await postForm("/api/oauth/token", {
    client_id: CLIENT_ID,
    grant_type: "refresh_token",
    refresh_token: refresh,
  });
  if (status !== 200 || !data.access_token || !data.refresh_token) {
    throw new RefreshError(`Token refresh failed (HTTP ${status})`, status);
  }
  return data;
}

async function fetchModels(token) {
  const response = await fetch(`${API_BASE}/models`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`/models returned HTTP ${response.status}`);
  const json = await response.json();
  return Array.isArray(json?.data) ? json.data.filter((model) => model?.id) : [];
}

function readModelCache() {
  try {
    const cache = JSON.parse(readFileSync(CACHE_FILE, "utf8"));
    if (isValidModelCache(cache)) return cache;
  } catch {}
  return null;
}

function writeModelCache(models) {
  try {
    mkdirSync(dirname(CACHE_FILE), { recursive: true });
    writeFileSync(CACHE_FILE, JSON.stringify({ ts: Date.now(), models }));
  } catch {}
}

function toProviderModel(model) {
  const info = Model.Info.default(PROVIDER, model.id);
  return {
    ...info,
    name: model.display_name || model.id,
    capabilities: {
      ...info.capabilities,
      tools: model.supports_tool_use !== false,
      input: [
        "text",
        ...(model.supports_image_in ? ["image"] : []),
        ...(model.supports_video_in ? ["video"] : []),
      ],
      temperature: false,
    },
    limit: {
      context: Number(model.context_length) || 262_144,
      output: DEFAULT_OUTPUT_LIMIT,
    },
  };
}

function providerInfo() {
  return {
    ...Provider.Info.empty(PROVIDER),
    name: "Kimi Code (subscription)",
    activation: "enabled",
    package: "@opencode/ai/providers/openai-compatible",
    settings: { baseURL: API_BASE },
    body: { temperature: 1 },
    integrationID: PROVIDER,
  };
}

export default Plugin.define({
  id: "kimi-subscription",
  async setup(ctx) {
    const cached = readModelCache();
    const source = { models: cached?.models || STATIC_MODELS };
    const ownsProvider = { value: false };
    let syncingModels = false;

    await ctx.provider.transform((editor) => {
      // Preserve the original plugin's behavior: an explicitly configured
      // provider wins over the subscription provider supplied here.
      if (editor.get(PROVIDER)) return;
      ownsProvider.value = true;
      editor.add({ info: providerInfo(), models: source.models.map(toProviderModel) });
    });

    await ctx.integration.transform((editor) => {
      editor.update(PROVIDER, (integration) => {
        integration.name = "Kimi Code (subscription)";
      });
      editor.method.update({
        integrationID: PROVIDER,
        method: {
          id: METHOD,
          type: "oauth",
          label: "Sign in with Kimi (subscription)",
        },
        authorize: async () => {
          const device = await requestDeviceCode();
          const deadline = Date.now() + Math.min(LOGIN_TIMEOUT_MS, Number(device.expires_in || 600) * 1000);
          return {
            url: device.verification_uri_complete || device.verification_uri || "",
            instructions: `Approve the sign-in in your browser.${device.user_code ? ` Code: ${device.user_code}` : ""}`,
            expiresAt: deadline,
            mode: "auto",
            callback: (async () => {
              let interval = Math.max(1, Number(device.interval || 5));
              while (Date.now() < deadline) {
                await sleep(interval * 1000);
                const result = await pollOnce(device.device_code);
                if (result.kind === "success") return toAuth(result.data);
                if (["denied", "expired", "error"].includes(result.kind)) {
                  throw new Error(`Kimi sign-in did not complete (${result.kind})`);
                }
                if (result.err === "slow_down") interval += 5;
              }
              throw new Error("Kimi sign-in timed out");
            })(),
          };
        },
        refresh: async (credential) => {
          if (!credential.refresh) throw new Error("Kimi credential has no refresh token; sign in again");
          return {
            ...toAuth(await refreshToken(credential.refresh)),
            ...(credential.metadata ? { metadata: credential.metadata } : {}),
          };
        },
      });
    });

    async function maybeSyncModels(token) {
      const current = readModelCache();
      if (current && Date.now() - current.ts < MODEL_TTL_MS) return;
      if (syncingModels) return;
      syncingModels = true;
      try {
        const models = await fetchModels(token);
        if (models.length) {
          writeModelCache(models);
          source.models = models;
          if (ownsProvider.value) await ctx.provider.reload();
          console.log(`[kimi-subscription] Refreshed ${models.length} models`);
        }
      } catch (error) {
        console.error(`[kimi-subscription] Model refresh failed: ${errorMessage(error)}`);
      } finally {
        syncingModels = false;
      }
    }

    // Resolve through V2 so stale credentials use the integration's serialized,
    // persisted refresh flow. Never log the returned access token.
    await ctx.session.hook(
      "http.request",
      async (event) => {
        const connection = await ctx.integration.connection.active(PROVIDER);
        const credential = connection ? await ctx.integration.connection.resolve(connection) : undefined;
        if (credential?.type !== "oauth") {
          throw new Error("kimi-code: not logged in; run `opencode auth login kimi-code --method oauth`");
        }
        event.request.headers.set("authorization", `Bearer ${credential.access}`);
        event.request.headers.delete("x-api-key");
        void maybeSyncModels(credential.access);
      },
      { providerID: PROVIDER },
    );

    console.log("[kimi-subscription] Loaded");
  },
});
