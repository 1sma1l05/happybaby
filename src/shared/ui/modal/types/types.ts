import type { ReactNode } from 'react';

export interface IModal {
  onClose: () => void;
  children: ReactNode;
}
