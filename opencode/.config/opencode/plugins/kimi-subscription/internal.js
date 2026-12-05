// Pure helpers retained from opencode-kimi-subscription 0.1.0 (MIT).
export const DEFAULT_OUTPUT_LIMIT = 65_536;

export class RefreshError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
    this.name = "RefreshError";
  }
}

export const errorMessage = (err) => (err instanceof Error ? err.message : String(err));

export function toAuth(data, now = Date.now()) {
  return {
    type: "oauth",
    methodID: "oauth",
    access: data.access_token,
    refresh: data.refresh_token,
    expires: now + Number(data.expires_in || 900) * 1000,
  };
}

export function classifyPollResponse(status, data) {
  if (status === 200 && data.access_token) return { kind: "success", data };
  const err = data.error || "";
  if (err === "authorization_pending" || err === "slow_down") return { kind: "pending", err };
  if (err === "access_denied") return { kind: "denied" };
  if (err === "expired_token") return { kind: "expired" };
  return { kind: "error", status, data };
}

export function isValidModelCache(value) {
  return Array.isArray(value?.models) && value.models.length > 0 && value.models.every((model) => model?.id);
}
