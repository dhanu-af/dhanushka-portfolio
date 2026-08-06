import { footer } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
        <span>
          © {new Date().getFullYear()} Dhanushka Kariyawasam. {footer.text}
        </span>
        <span className="font-serif-display text-white">DK</span>
      </div>
    </footer>
  );
}
