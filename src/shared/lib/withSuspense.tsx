import { JSX, Suspense } from 'react';

export const WithSuspense = (component: JSX.Element) => (
  <Suspense fallback={<div>Загрузка...</div>}>{component}</Suspense>
);
