// Simple line icons for the service cards. Drawn for this site, purely decorative.
const PATHS: Record<string, React.ReactNode> = {
  ac: (<><rect x="3" y="4" width="18" height="8" rx="2" /><path d="M6 9h12" /><path d="M7 16c0 1.5-1 1.5-1 3M12 16c0 1.5-1 1.5-1 3M17 16c0 1.5-1 1.5-1 3" /></>),
  'central-ac': (<><rect x="4" y="3" width="16" height="18" rx="2" /><circle cx="12" cy="12" r="4" /><path d="M12 8v8M8 12h8" /></>),
  fridge: (<><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M6 10h12M9 6v1.5M9 13v3" /></>),
  'washing-machine': (<><rect x="4" y="2" width="16" height="20" rx="2" /><circle cx="12" cy="14" r="4.5" /><path d="M7 6h.01M10 6h.01M14 6h3" /></>),
  'deep-freezer': (<><path d="M12 2v20M4 7l16 10M20 7L4 17" /><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5" /></>),
  emergency: (<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />),
}

export default function ServiceIcon({ id }: { id: string }) {
  return (
    <span className="svc-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24">{PATHS[id] ?? PATHS.ac}</svg>
    </span>
  )
}
