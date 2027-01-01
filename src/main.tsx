import '@app/styles/global.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from '@app/App';
import { QueryProvider } from '@app/providers/query-provider';
import { sentryRootOptions } from '@app/sentry';

const enableMocking = async () => {
  if (!import.meta.env.DEV || import.meta.env.VITE_ENABLE_MSW !== 'true') {
    return;
  }

  try {
    const { worker } = await import('@shared/mocks/browser');

    await worker.start({
      onUnhandledFrame: 'warn',
    });
  } catch (error) {
    console.error('MSW 실행에 실패했습니다.', error);
  }
};

enableMocking().then(() => {
  createRoot(document.getElementById('root')!, sentryRootOptions).render(
    <StrictMode>
      <QueryProvider>
        <App />
      </QueryProvider>
    </StrictMode>,
  );
});
