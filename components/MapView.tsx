// components/MapView.tsx
// Client-only. Imported via dynamic(() => import(...), { ssr: false }) in page.tsx.
// ALL leaflet references live inside functions/effects — never at module top level.
"use client";

import { useEffect, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Circle,
  Polyline,
  useMap,
  useMapEvents,
} from "react-leaflet";
import type { DivIcon } from "leaflet";
import type { SalonResult } from "@/app/api/search/route";

// ─── Lazy Leaflet loader ──────────────────────────────────────────────────────
type LeafletType = typeof import("leaflet");
let _L: LeafletType | null = null;

async function getL(): Promise<LeafletType> {
  if (_L) return _L;
  const L = (await import("leaflet")).default as unknown as LeafletType;
  await import("leaflet/dist/leaflet.css" as string);
  const proto = L.Icon.Default.prototype as { _getIconUrl?: unknown };
  delete proto._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl:
      "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  });
  _L = L;
  return L;
}

// ─── CSS injection (client-only) ──────────────────────────────────────────────
function injectStyles() {
  const id = "__sc_map_styles__";
  if (document.getElementById(id)) return;
  const s = document.createElement("style");
  s.id = id;
  s.textContent = `
    @keyframes sc-ping {
      0%   { transform:scale(1);   opacity:.8; }
      80%  { transform:scale(2.6); opacity:0;  }
      100% { transform:scale(2.6); opacity:0;  }
    }
    @keyframes sc-fadein {
      from { opacity:0; transform:translateY(-5px) scale(.95); }
      to   { opacity:1; transform:translateY(0)    scale(1);   }
    }
    .sc-marker-wrap { animation:sc-fadein .22s ease-out both; }
    .sc-ping-ring {
      position:absolute; inset:-8px; border-radius:50%;
      border:2px solid currentColor;
      animation:sc-ping 2.2s ease-out infinite;
      pointer-events:none;
    }
    .leaflet-popup-content-wrapper,
    .leaflet-popup-tip { display:none !important; }
    .leaflet-container { cursor:default !important; }
    .leaflet-control-zoom {
      border:1px solid rgba(255,255,255,.08) !important;
      border-radius:14px !important; overflow:hidden;
      box-shadow:0 4px 24px rgba(0,0,0,.5) !important;
    }
    .leaflet-control-zoom a {
      background:rgba(12,12,16,.95) !important;
      color:rgba(255,255,255,.5) !important;
      border:none !important;
      border-bottom:1px solid rgba(255,255,255,.06) !important;
      width:34px !important; height:34px !important;
      line-height:34px !important; font-size:16px !important;
      display:block; text-align:center;
      transition:background .15s,color .15s;
    }
    .leaflet-control-zoom a:hover {
      background:rgba(200,169,110,.15) !important;
      color:#c8a96e !important;
    }
    .leaflet-control-zoom-in  { border-radius:0 !important; }
    .leaflet-control-zoom-out { border-radius:0 !important; border-bottom:none !important; }
    .leaflet-control-attribution {
      background:rgba(0,0,0,.45) !important;
      color:rgba(255,255,255,.18) !important;
      font-size:9px !important; border-radius:6px 0 0 0 !important;
      backdrop-filter:blur(6px);
    }
    .leaflet-control-attribution a { color:rgba(255,255,255,.25) !important; }
  `;
  document.head.appendChild(s);
}

// ─── Colour by wait time — vivid neon palette ────────────────────────────────
function wc(wait: number | null) {
  // unknown  → steel blue-grey
  if (wait === null)
    return {
      pill: "rgba(110,115,145,.97)",
      ring: "#8890c8",
      glow: "rgba(136,144,200,.6)",
      text: "#d0d4ff",
    };
  // fast     → electric green
  if (wait < 10)
    return {
      pill: "rgba(0,225,85,.97)",
      ring: "#00e155",
      glow: "rgba(0,225,85,.8)",
      text: "#000",
    };
  // medium   → bright gold
  if (wait < 20)
    return {
      pill: "rgba(255,195,0,.97)",
      ring: "#ffc300",
      glow: "rgba(255,195,0,.8)",
      text: "#000",
    };
  // slow     → vivid red
  return {
    pill: "rgba(255,48,48,.97)",
    ring: "#ff3030",
    glow: "rgba(255,48,48,.8)",
    text: "#fff",
  };
}

// ─── Icon factories ───────────────────────────────────────────────────────────
function storeIcon(
  L: LeafletType,
  isPartner: boolean,
  isSelected: boolean,
  waitMin: number | null
): DivIcon {
  const c = wc(waitMin);
  const label = waitMin != null ? `${waitMin}m` : "?";

  if (isSelected) {
    return L.divIcon({
      html: `
        <div class="sc-marker-wrap" style="display:flex;flex-direction:column;align-items:center;filter:drop-shadow(0 8px 20px ${
          c.glow
        })">
          <div style="position:relative;background:linear-gradient(135deg,#ffe44d,#f5a800);color:#000;
            font-family:'SF Mono',ui-monospace,monospace;font-size:12px;font-weight:800;
            padding:7px 14px;border-radius:12px 12px 4px 12px;white-space:nowrap;
            box-shadow:0 0 0 2.5px rgba(255,255,255,.35),0 8px 28px rgba(255,195,0,.7),0 0 40px rgba(255,195,0,.4);">
            ${label}${
        isPartner
          ? `<span style="font-size:8px;margin-left:4px;opacity:.7">★</span>`
          : ""
      }
            <div class="sc-ping-ring" style="color:#ffe44d"></div>
          </div>
          <div style="width:0;height:0;border-left:7px solid transparent;border-right:7px solid transparent;border-top:10px solid #a07840;margin-top:-1px"></div>
        </div>`,
      className: "",
      iconSize: [80, 52],
      iconAnchor: [40, 52],
    });
  }

  if (isPartner) {
    return L.divIcon({
      html: `
        <div class="sc-marker-wrap" style="display:flex;flex-direction:column;align-items:center;filter:drop-shadow(0 4px 14px ${c.glow})">
          <div style="background:${c.pill};border:1.5px solid ${c.ring};color:#fff;
            font-family:'SF Mono',ui-monospace,monospace;font-size:11px;font-weight:700;
            padding:5px 10px;border-radius:10px;backdrop-filter:blur(12px);
            box-shadow:0 4px 20px ${c.glow},0 2px 8px rgba(0,0,0,.6);white-space:nowrap;
            display:flex;align-items:center;gap:6px;">
            <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${c.ring};box-shadow:0 0 8px ${c.ring};flex-shrink:0"></span>
            ${label}
          </div>
          <div style="width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:8px solid ${c.ring};margin-top:-1px;filter:drop-shadow(0 2px 4px ${c.glow})"></div>
        </div>`,
      className: "",
      iconSize: [72, 44],
      iconAnchor: [36, 44],
    });
  }

  return L.divIcon({
    html: `
      <div class="sc-marker-wrap" style="display:flex;flex-direction:column;align-items:center;filter:drop-shadow(0 2px 8px rgba(0,0,0,.5))">
        <div style="background:rgba(22,22,28,.9);border:1px solid rgba(255,255,255,.12);
          color:rgba(255,255,255,.88);font-family:'SF Mono',ui-monospace,monospace;
          font-size:10px;font-weight:700;padding:5px 9px;border-radius:8px;
          backdrop-filter:blur(10px);white-space:nowrap;">${label}</div>
        <div style="width:0;height:0;border-left:4px solid transparent;border-right:4px solid transparent;border-top:5px solid rgba(255,255,255,.12);margin-top:-1px"></div>
      </div>`,
    className: "",
    iconSize: [56, 38],
    iconAnchor: [28, 38],
  });
}

function userIcon(L: LeafletType): DivIcon {
  return L.divIcon({
    html: `
      <div style="position:relative;width:20px;height:20px">
        <div style="position:absolute;inset:0;border-radius:50%;background:rgba(200,169,110,.25);animation:sc-ping 2.4s ease-out infinite"></div>
        <div style="position:absolute;inset:3px;border-radius:50%;background:linear-gradient(135deg,#ffe44d,#f5a800);border:2.5px solid #fff;box-shadow:0 0 18px rgba(255,195,0,.95),0 2px 8px rgba(0,0,0,.5)"></div>
      </div>`,
    className: "",
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
}

function popupIcon(L: LeafletType, salon: SalonResult): DivIcon {
  const c = wc(salon.waitMin);
  const bar =
    salon.waitMin != null
      ? `<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
         <div style="flex:1;height:4px;background:rgba(255,255,255,.06);border-radius:4px;overflow:hidden">
           <div style="height:100%;width:${Math.min(
             (salon.waitMin / 45) * 100,
             100
           )}%;background:${c.ring};border-radius:4px"></div>
         </div>
         <span style="font-family:'SF Mono',monospace;font-size:11px;font-weight:700;color:${
           c.ring
         }">${salon.waitMin}m</span>
       </div>`
      : "";
  const cta = salon.bookingUrl
    ? `<a href="${salon.bookingUrl}" target="_blank" rel="noopener"
         style="display:block;background:linear-gradient(135deg,#c8a96e,#a07840);color:#000;border-radius:10px;
           padding:8px 0;text-align:center;font-family:'SF Mono',monospace;font-size:11px;
           font-weight:800;letter-spacing:.06em;text-decoration:none;">BOOK NOW →</a>`
    : `<a href="https://maps.google.com/?q=${encodeURIComponent(
        salon.address
      )}" target="_blank" rel="noopener"
         style="display:block;border:1px solid rgba(255,255,255,.1);color:rgba(255,255,255,.6);border-radius:10px;
           padding:8px 0;text-align:center;font-family:'SF Mono',monospace;font-size:11px;text-decoration:none;">DIRECTIONS →</a>`;

  return L.divIcon({
    html: `
      <div style="position:absolute;bottom:58px;left:50%;transform:translateX(-50%);
        background:rgba(10,10,14,.97);border:1px solid rgba(200,169,110,.35);
        border-radius:16px;padding:14px 16px;width:224px;
        box-shadow:0 20px 60px rgba(0,0,0,.7);animation:sc-fadein .2s ease-out both;">
        <div style="font-family:Georgia,serif;font-style:italic;font-size:15px;color:#fff;line-height:1.2;margin-bottom:6px">${salon.name}</div>
        <div style="font-family:'SF Mono',monospace;font-size:10px;color:rgba(255,255,255,.35);margin-bottom:10px">${salon.distMiles} mi · ${salon.price}</div>
        ${bar}${cta}
      </div>`,
    className: "",
    iconSize: [224, 160],
    iconAnchor: [112, 160],
  });
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function FlyTo({ center }: { center: [number, number] }) {
  const map = useMap();
  const prev = useRef("");
  useEffect(() => {
    if (!Array.isArray(center) || typeof center[0] !== "number") return;
    const key = `${center[0]},${center[1]}`;
    if (key === prev.current) return;
    prev.current = key;
    map.flyTo(center, 13, { animate: true, duration: 1.4, easeLinearity: 0.3 });
  }, [center, map]);
  return null;
}

function ZoomTracker({ onZoom }: { onZoom: (z: number) => void }) {
  useMapEvents({ zoom: (e) => onZoom(e.target.getZoom()) });
  return null;
}

// ─── Inner map (only rendered after L is loaded) ──────────────────────────────
interface InnerProps {
  L: LeafletType;
  center: [number, number];
  results: SalonResult[];
  selected: SalonResult | null;
  onSelect: (s: SalonResult) => void;
  setZoom: (z: number) => void;
}

function InnerMap({
  L,
  center,
  results,
  selected,
  onSelect,
  setZoom,
}: InnerProps) {
  const ranked = [...results].sort((a, b) => a.distMiles - b.distMiles);
  const routeLine: [number, number][] | null = selected
    ? [center, [selected.lat, selected.lng]]
    : null;

  return (
    <MapContainer
      center={center}
      zoom={13}
      style={{ height: "100%", width: "100%", background: "#0d0e12" }}
      zoomControl
      attributionControl
    >
      <TileLayer
        url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://stadiamaps.com/">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        maxZoom={20}
        minZoom={10}
      />

      <FlyTo center={center} />
      <ZoomTracker onZoom={setZoom} />

      <Circle
        center={center}
        radius={400}
        pathOptions={{
          color: "#00e5ff",
          fillColor: "#00e5ff",
          fillOpacity: 0.1,
          weight: 2,
          opacity: 0.6,
          dashArray: "5 6",
        }}
      />
      <Circle
        center={center}
        radius={32000}
        pathOptions={{
          color: "#4d9fff",
          fillColor: "#4d9fff",
          fillOpacity: 0.03,
          weight: 1.2,
          opacity: 0.25,
          dashArray: "3 10",
        }}
      />

      {routeLine && (
        <Polyline
          positions={routeLine}
          pathOptions={{
            color: "#ffd700",
            weight: 3.5,
            opacity: 0.95,
            dashArray: "10 8",
          }}
        />
      )}

      <Marker position={center} icon={userIcon(L)} zIndexOffset={1000} />

      {ranked.map((salon) => (
        <Marker
          key={salon.id}
          position={[salon.lat, salon.lng]}
          icon={storeIcon(
            L,
            salon.isPartner,
            selected?.id === salon.id,
            salon.waitMin
          )}
          eventHandlers={{ click: () => onSelect(salon) }}
          zIndexOffset={
            selected?.id === salon.id ? 2000 : salon.isPartner ? 500 : 0
          }
        />
      ))}

      {selected && (
        <Marker
          key={`popup-${selected.id}`}
          position={[selected.lat, selected.lng]}
          icon={popupIcon(L, selected)}
          interactive={false}
          zIndexOffset={1500}
        />
      )}
    </MapContainer>
  );
}

// ─── Shell ────────────────────────────────────────────────────────────────────
interface MapViewProps {
  center: [number, number];
  results: SalonResult[];
  selected: SalonResult | null;
  onSelect: (s: SalonResult) => void;
}

export default function MapView({
  center,
  results,
  selected,
  onSelect,
}: MapViewProps) {
  const [L, setL] = useState<LeafletType | null>(null);
  const [zoom, setZoom] = useState(13);

  useEffect(() => {
    injectStyles();
    getL().then(setL);
  }, []);

  const safeResults: SalonResult[] = Array.isArray(results) ? results : [];
  const safeCenter: [number, number] =
    Array.isArray(center) && typeof center[0] === "number"
      ? center
      : [36.25, -115.26];

  if (!L) {
    return (
      <div
        style={{
          height: "100%",
          width: "100%",
          background: "#0d0e12",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 12,
            color: "rgba(255,255,255,.2)",
          }}
        >
          Loading map…
        </span>
      </div>
    );
  }

  return (
    <InnerMap
      L={L}
      center={safeCenter}
      results={safeResults}
      selected={selected}
      onSelect={onSelect}
      setZoom={setZoom}
    />
  );
}
