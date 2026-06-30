const requiredEnv = {
  apiUrl: import.meta.env.VITE_API_URL ?? "http://localhost:8000",
  appEnv: import.meta.env.VITE_APP_ENV ?? "development",
};

export const env = Object.freeze(requiredEnv);