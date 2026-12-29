import { person } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-6 py-8 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {person.name}
        </p>
        <p>Gold Coast, Australia</p>
      </div>
    </footer>
  );
}
