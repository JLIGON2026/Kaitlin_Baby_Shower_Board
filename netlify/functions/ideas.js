const { getStore } = require("@netlify/blobs");

const STORE_NAME = "baby-shower-board";
const KEY = "ideas";

const HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type": "application/json",
};

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers: HEADERS, body: "" };
  }

  const store = getStore({
  name: STORE_NAME,
  siteID: process.env.BLOBS_SITE_ID,
  token: process.env.BLOBS_TOKEN,
});

  try {
    if (event.httpMethod === "GET") {
      const ideas = (await store.get(KEY, { type: "json" })) || [];
      return { statusCode: 200, headers: HEADERS, body: JSON.stringify(ideas) };
    }

    if (event.httpMethod === "POST") {
      const body = JSON.parse(event.body || "{}");
      const ideas = (await store.get(KEY, { type: "json" })) || [];

      if (body.action === "add") {
        const text = (body.text || "").trim().slice(0, 500);
        if (!text) {
          return { statusCode: 400, headers: HEADERS, body: JSON.stringify({ error: "Idea text is required" }) };
        }
        ideas.push({
          id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
          name: (body.name || "").trim().slice(0, 60),
          category: body.category || "Other",
          text,
          votes: 0,
          createdAt: Date.now(),
        });
      } else if (body.action === "vote") {
        const target = ideas.find((i) => i.id === body.id);
        if (target) target.votes = (target.votes || 0) + 1;
      } else {
        return { statusCode: 400, headers: HEADERS, body: JSON.stringify({ error: "Unknown action" }) };
      }

      await store.set(KEY, JSON.stringify(ideas));
      return { statusCode: 200, headers: HEADERS, body: JSON.stringify(ideas) };
    }

    return { statusCode: 405, headers: HEADERS, body: JSON.stringify({ error: "Method not allowed" }) };
  } catch (err) {
    return { statusCode: 500, headers: HEADERS, body: JSON.stringify({ error: err.message }) };
  }
};
