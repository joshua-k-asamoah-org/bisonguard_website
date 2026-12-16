/** Re-mounts on every route change, so each new page fades up into place. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
