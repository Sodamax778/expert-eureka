export const WEREAD_AUTH_ERROR_CODE = "WEREAD_AUTH_EXPIRED";
export const WEREAD_AUTH_MESSAGE = "微信读书连接码已失效或被拒绝，请重新获取连接码后连接。";

export function normalizeWereadSkillKey(value: string) {
  let key = value.trim().replace(/^Bearer\s+/i, "").trim();
  if ((key.startsWith('"') && key.endsWith('"')) || (key.startsWith("'") && key.endsWith("'"))) key = key.slice(1, -1).trim();
  return key;
}

export function isValidWereadSkillKey(value: string) {
  return /^wrk-[A-Za-z0-9_-]{8,}$/.test(normalizeWereadSkillKey(value));
}

export class WereadAuthenticationError extends Error {
  readonly status = 401;
  readonly code = WEREAD_AUTH_ERROR_CODE;
  constructor() { super(WEREAD_AUTH_MESSAGE); this.name = "WereadAuthenticationError"; }
}
