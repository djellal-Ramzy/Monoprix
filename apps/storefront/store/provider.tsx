'use client';

import { Provider } from 'react-redux';
import { store } from './index';
import type { ReactElement, ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }): ReactElement {
  return <Provider store={store}>{children}</Provider>;
}
