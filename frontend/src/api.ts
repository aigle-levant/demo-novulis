import { API_URL } from "./config";

export async function startBrowser() {
  const res = await fetch(`${API_URL}/start`, {
    method: "POST",
  });

  if (!res.ok) {
    throw new Error("Failed to start browser");
  }

  return res.json();
}

export async function navigate(url: string) {
  const res = await fetch(`${API_URL}/navigate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ url }),
  });

  if (!res.ok) {
    throw new Error("Navigation failed");
  }

  return res.json();
}
