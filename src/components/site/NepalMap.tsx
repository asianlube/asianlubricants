import { useState } from "react";

type D = { id: string; name: string; city: string; region: string | null; latitude: number; longitude: number };

// Simplified Nepal outline (lon, lat)
const outline: [number, number][] = [
  [80.06, 28.84], [80.5, 29.7], [80.95, 30.2], [81.5, 30.4], [82.2, 30.1], [83.0, 29.5], [83.6, 29.2],
  [84.2, 28.85], [85.1, 28.6], [85.7, 28.3], [86.4, 28.05], [87.1, 27.95], [88.1, 27.88], [88.2, 27.0],
  [88.05, 26.4], [87.3, 26.38], [86.5, 26.55], [85.7, 26.65], [85.0, 27.0], [84.5, 27.3], [83.9, 27.35],
  [83.3, 27.35], [82.7, 27.5], [81.9, 27.85], [81.2, 28.35], [80.5, 28.6],
];
const W = 800, H = 360, minLon = 79.8, maxLon = 88.4, minLat = 26.2, maxLat = 30.6;
const px = (lon: number) => ((lon - minLon) / (maxLon - minLon)) * W;
const py = (lat: number) => H - ((lat - minLat) / (maxLat - minLat)) * H;

export function NepalMap({ distributors }: { distributors: D[] }) {
  const [active, setActive] = useState<string | null>(distributors[0]?.id ?? null);
  const sel = distributors.find((d) => d.id === active);
  const path = outline.map(([lo, la], i) => `${i ? "L" : "M"}${px(lo).toFixed(1)},${py(la).toFixed(1)}`).join(" ") + "Z";
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div className="rounded-xl border border-border bg-card p-4 shadow-elegant">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Map of ENOL distributor hubs in Nepal">
          <path d={path} className="fill-secondary stroke-primary" strokeWidth={2} />
          {distributors.map((d) => {
            const x = px(Number(d.longitude)), y = py(Number(d.latitude));
            const on = d.id === active;
            return (
              <g key={d.id} className="cursor-pointer" onClick={() => setActive(d.id)}>
                <circle cx={x} cy={y} r={on ? 16 : 11} className="fill-accent/25" />
                <circle cx={x} cy={y} r={on ? 8 : 6} className={on ? "fill-accent" : "fill-primary"} />
                <text x={x} y={y - 18} textAnchor="middle" className="fill-foreground text-[13px] font-semibold">{d.city}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="space-y-2">
        {distributors.map((d) => (
          <button
            key={d.id}
            onClick={() => setActive(d.id)}
            className={`w-full rounded-lg border p-3 text-left transition-colors ${d.id === active ? "border-accent bg-accent/5" : "border-border bg-card hover:border-primary"}`}
          >
            <p className="font-semibold">{d.city}</p>
            <p className="text-sm text-muted-foreground">{d.name}{d.region ? ` · ${d.region}` : ""}</p>
          </button>
        ))}
        {sel && <p className="pt-2 text-xs text-muted-foreground">Selected: {sel.name}, {sel.city}</p>}
      </div>
    </div>
  );
}
