// src/utils.js

// Send API request
export const sendRequest = async ({ url, method, headers, body }) => {
  try {
    const formattedHeaders = {};
    headers.forEach(h => {
      if (h.key) formattedHeaders[h.key] = h.value;
    });

    const options = {
      method,
      headers: formattedHeaders,
    };

    if (method !== "GET" && body) {
      options.body = body;
    }

    const res = await fetch(url, options);
    const text = await res.text();

    return {
      status: res.status,
      statusText: res.statusText,
      headers: Object.fromEntries(res.headers.entries()),
      body: text,
    };
  } catch (err) {
    return { error: err.message };
  }
};

// Pretty-print JSON or fallback to raw text
export const prettyPrintBody = (body) => {
  try {
    return JSON.stringify(JSON.parse(body), null, 2);
  } catch {
    return body;
  }
};

// Copy text to clipboard
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  } catch (err) {
    console.error("Copy failed", err);
  }
};
