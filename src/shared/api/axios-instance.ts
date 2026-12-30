import axios from "axios";

import { API_BASE_URL } from "@shared/config/env";

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});
