// A small client for the deployed API, used by the post-deployment tests.
// Reads DENARII_URL (default: production), DENARII_USERNAME, DENARII_PASSWORD.

export const baseURL = (
  process.env.DENARII_URL || "https://denarii.onrender.com"
).replace(/\/$/, "");

let cookie = "";

export const request = async (method, path) => {
  const response = await fetch(`${baseURL}${path}`, {
    headers: { cookie },
    method,
  });

  const text = await response.text();

  return {
    body: text === "" ? undefined : JSON.parse(text),
    status: response.status,
  };
};

export const get = (path) => request("GET", path);

export const login = async () => {
  const { DENARII_PASSWORD: password, DENARII_USERNAME: username } =
    process.env;

  if (!username || !password) {
    throw new Error("DENARII_USERNAME and DENARII_PASSWORD must be set.");
  }

  const response = await fetch(`${baseURL}/authentication/login`, {
    body: JSON.stringify({ password, username }),
    headers: { "content-type": "application/json" },
    method: "POST",
  });

  const user = await response.json();

  if (response.status !== 200 || !user) {
    throw new Error(`Login failed (status ${response.status}).`);
  }

  // Keep only name=value of each cookie; the secret cookie is set once per
  // domain in BASE_URL, so take the first of each name.
  const cookies = new Map();

  for (const setCookie of response.headers.getSetCookie()) {
    const [pair] = setCookie.split(";");
    const name = pair.slice(0, pair.indexOf("="));

    if (!cookies.has(name)) {
      cookies.set(name, pair);
    }
  }

  cookie = [...cookies.values()].join("; ");

  return user;
};

export const logout = async () => {
  const response = await request("POST", "/authentication/logout");

  cookie = "";

  return response;
};
