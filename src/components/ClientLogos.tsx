import { clients } from "@/lib/content";

export default function ClientLogos() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {clients.map((c) => (
        <div
          key={c.name}
          className="flex h-24 items-center justify-center rounded-lg border border-black/10 bg-white px-4 text-center text-sm font-bold tracking-wide text-navy shadow-sm"
        >
          {c.name}
        </div>
      ))}
    </div>
  );
}
