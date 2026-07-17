const BASE_URL = "http://localhost:3000";

export async function startBrowser() {
  const res = await fetch(`${BASE_URL}/start`, {
    method: "POST",
  });

  if (!res.ok) {
    throw new Error("Failed to start browser");
  }

  return res.json();
}

export async function navigate(url: string) {
  const res = await fetch(`${BASE_URL}/navigate`, {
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
