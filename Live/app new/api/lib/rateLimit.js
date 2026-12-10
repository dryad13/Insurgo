const buckets = new Map();

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

export const CHAT_LIMITS = {
  perHour: Number(process.env.CHAT_RATE_PER_HOUR || 20),
  perDay: Number(process.env.CHAT_RATE_PER_DAY || 60),
  maxContent: Number(process.env.CHAT_MAX_CONTENT || 2000),
  maxHistory: Number(process.env.CHAT_MAX_HISTORY || 10),
};

export const INTAKE_LIMITS = {
  perHour: Number(process.env.INTAKE_RATE_PER_HOUR || 8),
  perDay: Number(process.env.INTAKE_RATE_PER_DAY || 20),
  maxFiles: Number(process.env.INTAKE_MAX_FILES || 400),
};

export const ADMIN_LIMITS = {
  perHour: Number(process.env.ADMIN_AUTH_PER_HOUR || 10),
  minTokenLength: 20,
};

function prune(now) {
  for (const [key, rec] of buckets) {
    if (now - rec.dayStart > DAY_MS && now - rec.hourStart > HOUR_MS) {
      buckets.delete(key);
    }
  }
}

export function consumeBudget(key, { perHour, perDay }) {
  const now = Date.now();
  if (buckets.size > 8000) prune(now);
  const rec = buckets.get(key) || {
    hourStart: now,
    hourCount: 0,
    dayStart: now,
    dayCount: 0,
  };
  if (now - rec.hourStart > HOUR_MS) {
    rec.hourStart = now;
    rec.hourCount = 0;
  }
  if (now - rec.dayStart > DAY_MS) {
    rec.dayStart = now;
    rec.dayCount = 0;
  }
  if (rec.hourCount >= perHour) {
    buckets.set(key, rec);
    return {
      ok: false,
      retryAfterSec: Math.ceil((HOUR_MS - (now - rec.hourStart)) / 1000),
      reason: 'hourly',
    };
  }
  if (perDay && rec.dayCount >= perDay) {
    buckets.set(key, rec);
    return {
      ok: false,
      retryAfterSec: Math.ceil((DAY_MS - (now - rec.dayStart)) / 1000),
      reason: 'daily',
    };
  }
  rec.hourCount += 1;
  rec.dayCount += 1;
  buckets.set(key, rec);
  return { ok: true, remainingHour: perHour - rec.hourCount };
}

export function consumeChatBudget(ip) {
  return consumeBudget(`chat:${ip}`, {
    perHour: CHAT_LIMITS.perHour,
    perDay: CHAT_LIMITS.perDay,
  });
}

export function consumeIntakeBudget(ip) {
  return consumeBudget(`intake:${ip}`, {
    perHour: INTAKE_LIMITS.perHour,
    perDay: INTAKE_LIMITS.perDay,
  });
}

export function consumeAdminAuthBudget(ip) {
  return consumeBudget(`admin:${ip}`, {
    perHour: ADMIN_LIMITS.perHour,
    perDay: ADMIN_LIMITS.perHour * 4,
  });
}

export function resetRateLimits() {
  buckets.clear();
}

export function peekRateLimits() {
  return buckets;
}
