export function Logo({ tamanho = 36 }: { tamanho?: number }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="18" fill="var(--anil)" />
      <path d="M12 30h40a20 20 0 0 1-40 0z" fill="var(--milho)" />
      <path d="M8 30h48" stroke="var(--milho)" strokeWidth="4" strokeLinecap="round" />
      <path className="vapor" d="M25 22c0-4 4-4 4-9M35 22c0-4 4-4 4-9" stroke="var(--milho)" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}
