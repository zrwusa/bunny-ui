'use client';

import type * as React from 'react';
import { Toaster as SonnerToaster, toast } from 'sonner';

export type ToasterProps = React.ComponentProps<typeof SonnerToaster>;

function Toaster({ richColors = true, closeButton = true, ...props }: ToasterProps) {
  return <SonnerToaster richColors={richColors} closeButton={closeButton} {...props} />;
}

export { Toaster, toast };
