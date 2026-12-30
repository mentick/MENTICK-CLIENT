import { http, HttpResponse } from "msw/http";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").replace(
  /\/+$/,
  "",
);

export const testHandlers = [
  http.get(`${API_BASE_URL}/api/test`, () => {
    return HttpResponse.json({
      message: "MSW 연결 성공",
      data: { ok: true },
    });
  }),
];
