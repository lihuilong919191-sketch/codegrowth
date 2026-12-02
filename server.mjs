import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const port = Number(process.env.PORT || 4173);

async function loadLocalEnv() {
  try {
    const text = await readFile(join(root, ".env.local"), "utf8");
    for (const rawLine of text.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const index = line.indexOf("=");
      if (index <= 0) continue;
      const key = line.slice(0, index).trim();
      const value = line.slice(index + 1).trim().replace(/^(['"])(.*)\1$/, "$2");
      if (!(key in process.env)) process.env[key] = value;
    }
  } catch {}
}

await loadLocalEnv();

const AI_BASE_URL = (process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com").replace(/\/+$/, "");
const AI_MODEL = process.env.DEEPSEEK_MODEL || "deepseek-v4.1-flash";
const AI_REASONING_EFFORT = process.env.DEEPSEEK_REASONING_EFFORT || "low";
const AI_API_KEY = process.env.DEEPSEEK_API_KEY || "";
const SANDBOX_URL = process.env.C_SANDBOX_URL || "";
const SANDBOX_TOKEN = process.env.C_SANDBOX_TOKEN || "";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function sendJson(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "GET,POST,OPTIONS" });
  response.end(JSON.stringify(body));
}

async function readJsonBody(request, limit = 2 * 1024 * 1024) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > limit) throw new Error("请求内容过大。");
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function chatEndpoint(baseUrl) {
  return baseUrl.endsWith("/chat/completions") ? baseUrl : `${baseUrl}/chat/completions`;
}

async function requestModel(payload) {
  if (!AI_API_KEY) throw new Error("服务端尚未配置 DEEPSEEK_API_KEY。");
  const messages = Array.isArray(payload.messages) ? payload.messages : [];
  if (!messages.length) throw new Error("请求中没有 messages。");
  const send = async (jsonMode) => {
    const upstreamBody = {
      model: AI_MODEL,
      messages,
      temperature: Number(payload.temperature ?? 0.35),
      max_tokens: Number(payload.maxTokens ?? 1600),
      reasoning_effort: AI_REASONING_EFFORT
    };
    if (jsonMode && payload.json) upstreamBody.response_format = { type: "json_object" };
    return fetch(chatEndpoint(AI_BASE_URL), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${AI_API_KEY}`
      },
      body: JSON.stringify(upstreamBody),
      signal: AbortSignal.timeout(240000)
    });
  };
  let response = await send(true);
  if (!response.ok && payload.json && [400, 404, 422].includes(response.status)) response = await send(false);
  if (!response.ok) {
    let detail = "";
    try {
      const data = await response.json();
      detail = data?.error?.message || data?.message || "";
    } catch {}
    throw new Error(`DeepSeek API 请求失败（${response.status}）${detail ? `：${detail}` : ""}`);
  }
  const data = await response.json();
  const rawContent = data?.choices?.[0]?.message?.content;
  const content = Array.isArray(rawContent)
    ? rawContent.map((part) => part?.text || part?.content || "").join("")
    : String(rawContent || "");
  if (!content.trim()) throw new Error("DeepSeek API 没有返回有效内容。");
  return content;
}

async function requestSandbox(payload) {
  if (!SANDBOX_URL) throw new Error("服务端尚未配置 C_SANDBOX_URL。");
  const response = await fetch(SANDBOX_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(SANDBOX_TOKEN ? { "Authorization": `Bearer ${SANDBOX_TOKEN}` } : {})
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(30000)
  });
  if (!response.ok) throw new Error(`代码沙箱请求失败（${response.status}）。`);
  return response.json();
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);
    if (request.method === "OPTIONS") {
      response.writeHead(204, { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "GET,POST,OPTIONS" }).end();
      return;
    }

    if (request.method === "GET" && url.pathname === "/api/health") {
      sendJson(response, 200, {
        ok: true,
        model: AI_MODEL,
        reasoningEffort: AI_REASONING_EFFORT,
        modelConfigured: Boolean(AI_API_KEY),
        sandboxConfigured: Boolean(SANDBOX_URL)
      });
      return;
    }

    if (request.method === "POST" && url.pathname === "/api/model/chat") {
      try {
        const payload = await readJsonBody(request);
        const content = await requestModel(payload);
        sendJson(response, 200, { content, model: AI_MODEL, reasoningEffort: AI_REASONING_EFFORT });
      } catch (error) {
        sendJson(response, 502, { error: error.message || "模型请求失败。" });
      }
      return;
    }

    if (request.method === "POST" && url.pathname === "/api/sandbox/run") {
      try {
        const payload = await readJsonBody(request);
        sendJson(response, 200, await requestSandbox(payload));
      } catch (error) {
        sendJson(response, 503, { error: error.message || "代码沙箱不可用。" });
      }
      return;
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      response.writeHead(405).end("Method not allowed");
      return;
    }

    let pathname = decodeURIComponent(url.pathname);
    if (pathname === "/") pathname = "/index.html";
    const safeRelative = normalize(pathname).replace(/^([/\\])+/, "");
    if (safeRelative.split(/[\\/]+/).some((segment) => segment.startsWith("."))) {
      response.writeHead(404).end("Not found");
      return;
    }
    const filePath = join(root, safeRelative);
    if (!filePath.startsWith(root.endsWith(sep) ? root : root + sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    const info = await stat(filePath);
    if (!info.isFile()) throw new Error("Not a file");
    const content = await readFile(filePath);
    response.writeHead(200, {
      "Content-Type": types[extname(filePath).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store"
    });
    if (request.method === "HEAD") response.end();
    else response.end(content);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
  }
});

server.listen(port, () => {
  console.log(`CodeGrowth web app: http://localhost:${port} (model=${AI_MODEL}, reasoning=${AI_REASONING_EFFORT})`);
});