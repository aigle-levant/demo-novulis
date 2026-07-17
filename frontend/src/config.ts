export const API_URL = import.meta.env.VITE_BACKEND_URL;
export const WS_URL = API_URL.replace(/^http/, "ws");
