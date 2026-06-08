import type { ReactNode } from 'react';

type ModalProps = {
  title: string;
  children?: ReactNode;
};

export function Modal({ title, children }: ModalProps) {
  return (
    <section className="card-surface p-6">
      {/* TODO: Replace with accessible dialog behavior during implementation. */}
      <h2>{title}</h2>
      {children}
    </section>
  );
}
