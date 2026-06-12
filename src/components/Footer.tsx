import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto max-w-5xl px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-muted">
        <p>
          Designed &amp; built by {profile.name}
        </p>
        <p>{new Date().getFullYear()} — All rights reserved</p>
      </div>
    </footer>
  );
}
