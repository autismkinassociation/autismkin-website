// Serves the Caregiver Course videos (and their captions and preview images)
// from the R2 bucket "autismkin-videos" to autismkin.com.
// Supports seeking (HTTP range requests) and lets the site load the captions.
// Files live under v1/, for example /v1/p2-l1-en.mp4, /v1/p2-l1-en.vtt, /v1/p2-l1-en.jpg

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Range",
  "Access-Control-Expose-Headers": "Content-Length, Content-Range, Accept-Ranges, ETag",
};

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS });
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", { status: 405, headers: CORS });

    const key = decodeURIComponent(new URL(request.url).pathname.slice(1));
    if (!/^v1\/[a-z0-9-]+\.(mp4|vtt|jpg)$/.test(key)) return new Response("Not found", { status: 404, headers: CORS });

    const object = request.method === "HEAD"
      ? await env.VIDEOS.head(key)
      : await env.VIDEOS.get(key, { range: request.headers, onlyIf: request.headers });
    if (!object) return new Response("Not found", { status: 404, headers: CORS });

    const headers = new Headers(CORS);
    object.writeHttpMetadata(headers);
    headers.set("ETag", object.httpEtag);
    headers.set("Accept-Ranges", "bytes");

    // Conditional request matched (or HEAD): no body.
    if (!("body" in object) || !object.body) {
      headers.set("Content-Length", String(object.size));
      return new Response(null, { status: request.method === "HEAD" ? 200 : 304, headers });
    }

    const r = object.range;
    if (request.headers.has("range") && r) {
      const start = "offset" in r ? r.offset : "suffix" in r ? object.size - r.suffix : 0;
      const length = "length" in r ? r.length : object.size - start;
      headers.set("Content-Range", `bytes ${start}-${start + length - 1}/${object.size}`);
      headers.set("Content-Length", String(length));
      return new Response(object.body, { status: 206, headers });
    }
    headers.set("Content-Length", String(object.size));
    return new Response(object.body, { status: 200, headers });
  },
};
