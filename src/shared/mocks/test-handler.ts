import { http, HttpResponse } from 'msw/http';

import type { ApiResponse } from '@shared/api/api-response';
import { API_BASE_URL } from '@shared/config/env';

const NORMALIZED_API_BASE_URL = (API_BASE_URL ?? '').replace(/\/+$/, '');

export const testHandlers = [
  http.get(`${NORMALIZED_API_BASE_URL}/api/test`, () => {
    return HttpResponse.json<ApiResponse<{ ok: boolean }>>({
      status: 200,
      code: 'SUCCESS',
      message: 'MSW 연결 성공',
      data: { ok: true },
    });
  }),
];
