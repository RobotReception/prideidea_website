type Kind = "ai" | "workflow" | "integration" | "custom" | "training" | "chat" | "screening" | "identity" | "ticket" | "vision" | "mission" | "people";

/** One optical size and a consistent two-colour construction across the site. */
export function BrandIcon({ kind }: { kind: Kind }) {
  return <svg className="pi-brand-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === "ai" && <><rect className="pi-icon-wash" x="7" y="7" width="18" height="18" rx="4"/><path d="M12 3v4m8-4v4M12 25v4m8-4v4M3 12h4m-4 8h4m18-8h4m-4 8h4"/><path className="pi-icon-accent" d="m12 20 4-8 4 8m-6-3h4"/></>}
    {kind === "workflow" && <><rect className="pi-icon-wash" x="3" y="3" width="10" height="8" rx="2"/><rect x="19" y="21" width="10" height="8" rx="2"/><path d="M8 11v9h11"/><path className="pi-icon-accent" d="M13 7h11v14m-4-5 4 5 4-5"/></>}
    {kind === "integration" && <><rect className="pi-icon-wash" x="3" y="10" width="9" height="12" rx="2"/><rect x="20" y="10" width="9" height="12" rx="2"/><path className="pi-icon-accent" d="M12 16h8m-5-3 3 3-3 3"/><path d="M7 6v4m18-4v4M7 22v4m18-4v4"/></>}
    {kind === "custom" && <><rect className="pi-icon-wash" x="3" y="5" width="26" height="22" rx="3"/><path d="M3 11h26"/><path className="pi-icon-accent" d="m12 15-4 4 4 4m8-8 4 4-4 4"/></>}
    {kind === "training" && <><path className="pi-icon-wash" d="m2 12 14-7 14 7-14 7-14-7Z"/><path d="M7 15v8c6 4 12 4 18 0v-8"/><path className="pi-icon-accent" d="M30 12v11"/></>}
    {kind === "chat" && <><path className="pi-icon-wash" d="M4 5h24v18H13l-7 5v-5H4V5Z"/><path d="M9 11h14"/><path className="pi-icon-accent" d="M9 17h9"/></>}
    {kind === "screening" && <><path className="pi-icon-wash" d="m16 3 11 4v9c0 6-5 10-11 13C10 26 5 22 5 16V7l11-4Z"/><circle cx="15" cy="14" r="4"/><path className="pi-icon-accent" d="m18 17 4 4"/></>}
    {kind === "identity" && <><rect className="pi-icon-wash" x="3" y="6" width="26" height="20" rx="3"/><circle cx="11" cy="13" r="3"/><path d="M6 22a5 5 0 0 1 10 0"/><path className="pi-icon-accent" d="m20 17 3 3 5-6"/></>}
    {kind === "ticket" && <><path className="pi-icon-wash" d="M4 7h24v6a3 3 0 0 0 0 6v6H4v-6a3 3 0 0 0 0-6V7Z"/><path d="M20 7v3m0 4v4m0 4v3"/><path className="pi-icon-accent" d="m8 16 3 3 5-6"/></>}
    {kind === "vision" && <><path className="pi-icon-wash" d="M2 16S7 7 16 7s14 9 14 9-5 9-14 9S2 16 2 16Z"/><circle className="pi-icon-accent" cx="16" cy="16" r="4"/></>}
    {kind === "mission" && <><path className="pi-icon-wash" d="M7 28V4h18l-4 6 4 6H7"/><path className="pi-icon-accent" d="M7 4h18l-4 6"/></>}
    {kind === "people" && <><circle className="pi-icon-wash" cx="12" cy="10" r="5"/><path d="M3 28v-3a9 9 0 0 1 18 0v3"/><path className="pi-icon-accent" d="M23 5a5 5 0 0 1 0 10m2 5a8 8 0 0 1 4 7"/></>}
  </svg>;
}
