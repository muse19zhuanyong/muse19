// wa10-feishu-webhook — 10娃飞书机器人入口（Supabase Edge Function）
// 路线：飞书事件订阅 im.message.receive_v1 -> 本函数 -> 验签/解密 -> 落收件箱表
//       -> 回占位/帮助；10娃本人不在函数里，靠读 public."10wa_feishu_inbox" 处理。
// 必需 secrets（Supabase Dashboard -> Edge Functions -> Secrets，用户本人填写）：
//   WA10_FEISHU_APP_ID / WA10_FEISHU_APP_SECRET
//   WA10_FEISHU_ENCRYPT_KEY / WA10_FEISHU_VERIFICATION_TOKEN（事件订阅页）
// SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY 由 Supabase 自动注入。
// 部署必须 --no-verify-jwt：飞书的 challenge 和事件请求不带 Authorization 头。
// 防噪：机器人消息默认丢弃；群聊必须真正 @ 本机器人；含「撤回」直接忽略；
//       自动回复永不 @ 回去。改权限后必须重新发布应用版本 + 管理员审批。

declare const EdgeRuntime: { waitUntil(p: Promise<unknown>): void } | undefined;

const FEISHU_API = "https://open.feishu.cn";
const APP_ID = (Deno.env.get("WA10_FEISHU_APP_ID") ?? "").trim();
const APP_SECRET = (Deno.env.get("WA10_FEISHU_APP_SECRET") ?? "").trim();
const ENCRYPT_KEY = (Deno.env.get("WA10_FEISHU_ENCRYPT_KEY") ?? "").trim();
const VERIFICATION_TOKEN = (Deno.env.get("WA10_FEISHU_VERIFICATION_TOKEN") ?? "").trim();
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";

const enc = new TextEncoder();

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// signature = SHA256(timestamp + nonce + EncryptKey + 原始请求体)
async function verifySignature(rawBody: string, headers: Headers): Promise<boolean> {
  const timestamp = headers.get("x-lark-request-timestamp") ?? "";
  const nonce = headers.get("x-lark-request-nonce") ?? "";
  const signature = headers.get("x-lark-signature") ?? "";
  if (!timestamp || !nonce || !signature) return false;
  const ts = Number(timestamp);
  if (!Number.isFinite(ts)) return false;
  // 7 小时窗口覆盖飞书事件重试链
  if (Math.abs(Math.floor(Date.now() / 1000) - ts) > 7 * 3600) return false;
  const digest = await crypto.subtle.digest(
    "SHA-256",
    enc.encode(timestamp + nonce + ENCRYPT_KEY + rawBody),
  );
  const hex = [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return timingSafeEqual(hex, signature);
}

// 事件体 AES 解密（飞书控制台开启「事件加密」时才需要）
async function decryptBody(encryptB64: string): Promise<string> {
  const raw = Uint8Array.from(atob(encryptB64), (c) => c.charCodeAt(0));
  const keyBytes = await crypto.subtle.digest("SHA-256", enc.encode(ENCRYPT_KEY));
  const key = await crypto.subtle.importKey("raw", keyBytes, { name: "AES-CBC" }, false, [
    "decrypt",
  ]);
  const pt = await crypto.subtle.decrypt(
    { name: "AES-CBC", iv: raw.slice(0, 16) },
    key,
    raw.slice(16),
  );
  // WebCrypto 已自动去除 PKCS#7 填充，不要再手动 strip
  return new TextDecoder().decode(pt);
}

// ------------------------------------------------------------ 飞书 API
let tokenCache: { token: string; expiresAt: number } | null = null;

async function getTenantAccessToken(): Promise<string> {
  const now = Date.now();
  if (tokenCache && tokenCache.expiresAt - 60_000 > now) return tokenCache.token;
  const res = await fetch(`${FEISHU_API}/open-apis/auth/v3/tenant_access_token/internal`, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ app_id: APP_ID, app_secret: APP_SECRET }),
  });
  const data = await res.json();
  if (data.code !== 0) {
    throw new Error(`get tenant_access_token failed: ${data.code} ${data.msg}`);
  }
  tokenCache = { token: data.tenant_access_token, expiresAt: now + data.expire * 1000 };
  return tokenCache.token;
}

let botCache: { openId: string; name: string } | null = null;

async function getBotInfo(): Promise<{ openId: string; name: string }> {
  if (botCache) return botCache;
  const token = await getTenantAccessToken();
  const res = await fetch(`${FEISHU_API}/open-apis/bot/v3/info`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (data.code !== 0 || !data.bot?.open_id) {
    throw new Error(`get bot info failed: ${data.code} ${data.msg}`);
  }
  botCache = { openId: data.bot.open_id, name: data.bot.app_name ?? "" };
  return botCache;
}

async function replyText(
  chatType: string,
  chatId: string,
  messageId: string,
  text: string,
): Promise<void> {
  const token = await getTenantAccessToken();
  const path = chatType === "p2p"
    ? "/open-apis/im/v1/messages?receive_id_type=chat_id"
    : `/open-apis/im/v1/messages/${messageId}/reply`;
  const body = chatType === "p2p"
    ? { receive_id: chatId, msg_type: "text", content: JSON.stringify({ text }) }
    : { msg_type: "text", content: JSON.stringify({ text }) };
  const res = await fetch(`${FEISHU_API}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (data.code !== 0) throw new Error(`reply failed: ${data.code} ${data.msg}`);
}

// ------------------------------------------------------------ 收件箱落盘
async function insertInbox(row: Record<string, unknown>): Promise<void> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/10wa_feishu_inbox`, {
    method: "POST",
    headers: {
      apikey: SERVICE_ROLE_KEY,
      Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
      "Content-Type": "application/json",
      // message_id 唯一约束 + ignore-duplicates：事件至少投递一次，靠它幂等去重
      Prefer: "resolution=ignore-duplicates,return=minimal",
    },
    body: JSON.stringify(row),
  });
  if (!res.ok) {
    throw new Error(`inbox insert failed: ${res.status} ${await res.text()}`);
  }
}

function extractText(messageType: string, contentJson: string): string {
  try {
    const c = JSON.parse(contentJson);
    if (messageType === "text" && typeof c.text === "string") {
      return c.text.replace(/@_user_\d+\s*/g, "").trim();
    }
    if (messageType === "post" && c.post) {
      const parts: string[] = [];
      for (const lang of Object.keys(c.post)) {
        const block = c.post[lang];
        if (block.title) parts.push(block.title);
        for (const line of block.content ?? []) {
          if (!Array.isArray(line)) continue;
          for (const el of line) {
            if (el?.tag === "text" && el.text) parts.push(el.text);
            else if (el?.tag === "a" && el.href) parts.push(el.href);
          }
        }
      }
      return parts.join("\n").replace(/@_user_\d+\s*/g, "").trim();
    }
  } catch {
    return "";
  }
  return "";
}

const HELP_TEXT =
  "10娃在线。我是情感能手 & 线上聊天总参谋：把「她说」或微信聊天记录发我，备注关系阶段、目标、对方背景、卡点，我来复盘、拆信号、给三版话术。";

async function handleMessageEvent(event: any): Promise<void> {
  const sender = event?.sender ?? {};
  const message = event?.message ?? {};
  // 机器人消息默认丢弃，防机器人互 @ 死循环
  if (sender.sender_type !== "user") return;

  const chatType: string = message.chat_type ?? "";
  const chatId: string = message.chat_id ?? "";
  const messageId: string = message.message_id ?? "";
  const messageType: string = message.message_type ?? "";
  const text = extractText(messageType, message.content ?? "");

  if (text.includes("撤回")) return;

  // 群聊必须真正 @ 本机器人（严格比对本应用视角的 bot open_id）
  if (chatType === "group") {
    const mentions: any[] = message.mentions ?? [];
    if (mentions.length === 0) return;
    const bot = await getBotInfo();
    const mentioned = mentions.some((m) => m?.id?.open_id === bot.openId);
    if (!mentioned) return;
  }

  await insertInbox({
    message_id: messageId,
    chat_id: chatId,
    chat_type: chatType,
    sender_open_id: sender.sender_id?.open_id ?? "",
    message_type: messageType,
    content: text,
    raw: event,
    replied: false,
  });

  const reply = ["帮助", "help", "ping", "在吗"].includes(text.toLowerCase())
    ? HELP_TEXT
    : "收到，10娃已记下，稍后回你。";
  await replyText(chatType, chatId, messageId, reply);
}

// ------------------------------------------------------------ 入口
Deno.serve(async (req: Request) => {
  const missing = [
    ["WA10_FEISHU_APP_ID", APP_ID],
    ["WA10_FEISHU_APP_SECRET", APP_SECRET],
    ["WA10_FEISHU_ENCRYPT_KEY", ENCRYPT_KEY],
    ["WA10_FEISHU_VERIFICATION_TOKEN", VERIFICATION_TOKEN],
  ].filter(([, v]) => !v).map(([n]) => n);

  if (req.method === "GET") {
    // 健康检查：只报 secret 是否已填（不报值），并真实换 token + 查机器人身份
    if (!APP_ID || !APP_SECRET) {
      return json({ ok: false, stage: "secrets", missing }, 500);
    }
    try {
      const bot = await getBotInfo();
      return json({
        ok: true,
        bot_name: bot.name,
        bot_open_id_suffix: bot.openId.slice(-6),
        missing_secrets: missing,
      });
    } catch (e) {
      return json({ ok: false, stage: "feishu_api", error: String(e), missing }, 502);
    }
  }

  if (req.method !== "POST") return json({ ok: false, error: "method not allowed" }, 405);

  const rawBody = await req.text();
  let body: any;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return json({ ok: false, error: "invalid json" }, 400);
  }

  // 加密事件体：先验签再解密
  if (typeof body.encrypt === "string") {
    if (!ENCRYPT_KEY) return json({ ok: false, error: "encrypt key not configured" }, 500);
    if (!(await verifySignature(rawBody, req.headers))) {
      console.error("[wa10-feishu] encrypted body: bad signature");
      return json({ ok: false, error: "bad signature" }, 401);
    }
    try {
      body = JSON.parse(await decryptBody(body.encrypt));
    } catch {
      console.error("[wa10-feishu] encrypted body: decrypt failed");
      return json({ ok: false, error: "decrypt failed" }, 400);
    }
  } else if (ENCRYPT_KEY && req.headers.get("x-lark-signature")) {
    if (!(await verifySignature(rawBody, req.headers))) {
      console.error("[wa10-feishu] plaintext body: bad signature");
      return json({ ok: false, error: "bad signature" }, 401);
    }
  }

  // 飞书保存请求网址时的握手，必须同步原样返回 challenge
  if (body.type === "url_verification") {
    if (!VERIFICATION_TOKEN) {
      return json({ ok: false, error: "verification token not configured" }, 500);
    }
    if (!timingSafeEqual(String(body.token ?? ""), VERIFICATION_TOKEN)) {
      console.error(
        `[wa10-feishu] url_verification token mismatch: got_len=${String(body.token ?? "").length} want_len=${VERIFICATION_TOKEN.length}`,
      );
      return json({ ok: false, error: "bad verification token" }, 403);
    }
    console.log("[wa10-feishu] url_verification ok");
    return json({ challenge: body.challenge });
  }

  // 事件体 token 校验（header.token 为新版格式，body.token 为旧版）
  const eventToken = String(body.header?.token ?? body.token ?? "");
  if (!VERIFICATION_TOKEN || !timingSafeEqual(eventToken, VERIFICATION_TOKEN)) {
    console.error(
      `[wa10-feishu] event token mismatch: got_len=${eventToken.length} want_len=${VERIFICATION_TOKEN.length}`,
    );
    return json({ ok: false, error: "bad verification token" }, 403);
  }

  const eventType = body.header?.event_type ?? body.event?.type ?? "";
  if (eventType !== "im.message.receive_v1") return json({ ok: true, ignored: eventType });

  // 先回 200 再后台处理，避免飞书超时重试
  const work = handleMessageEvent(body.event).catch((e) =>
    console.error(`[wa10-feishu] handle failed: ${e}`)
  );
  if (typeof EdgeRuntime !== "undefined" && EdgeRuntime) {
    EdgeRuntime.waitUntil(work);
  } else {
    await work;
  }
  return json({ ok: true });
});
