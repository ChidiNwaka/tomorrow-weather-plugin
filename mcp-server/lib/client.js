import fetch from "node-fetch";

const BASE_URL = "https://api.tomorrow.io/v4";

function getApiKey() {
  const key = process.env.TOMORROW_API_KEY;
  if (!key) {
    throw new Error(
      "TOMORROW_API_KEY environment variable is not set. " +
        "Get your free API key at https://app.tomorrow.io/development/keys"
    );
  }
  return key;
}

/**
 * POST request to Tomorrow.io (used by most data endpoints)
 */
export async function fetchTomorrow(path, body) {
  const apiKey = getApiKey();
  const url = `${BASE_URL}${path}?apikey=${apiKey}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await response.json();

  if (!response.ok) {
    const message = data?.message || data?.error || JSON.stringify(data);
    throw new Error(`Tomorrow.io API error (${response.status}): ${message}`);
  }

  return data;
}

/**
 * Generic REST request for endpoints that use GET/POST/DELETE (Locations, etc.)
 */
export async function fetchTomorrowRaw(method, path, body) {
  const apiKey = getApiKey();
  const url = `${BASE_URL}${path}?apikey=${apiKey}`;

  const options = {
    method,
    headers: { "Content-Type": "application/json" },
  };

  if (body && method !== "GET") {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(url, options);

  if (response.status === 204) {
    return { success: true };
  }

  const data = await response.json();

  if (!response.ok) {
    const message = data?.message || data?.error || JSON.stringify(data);
    throw new Error(`Tomorrow.io API error (${response.status}): ${message}`);
  }

  return data;
}
