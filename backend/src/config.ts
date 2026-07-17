export const config = {
  port: Number(process.env.PORT) || 3000,

  frontendUrl: process.env.FRONTEND_URL!,
  backendUrl: process.env.BACKEND_URL!,
};