import axios from "axios";

import { env } from "@/config/env";
import { setupInterceptors } from "@/api/interceptors";

export const api = axios.create({
  baseURL: env.apiUrl,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

setupInterceptors(api);