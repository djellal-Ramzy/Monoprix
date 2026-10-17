'use client';

import { Toaster as SonnerToaster } from 'sonner';
import type { ComponentProps, ReactElement } from 'react';

export function Toaster(
  props: ComponentProps<typeof SonnerToaster>,
): ReactElement {
  return <SonnerToaster richColors closeButton {...props} />;
}
