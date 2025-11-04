"use client";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "@/store/store";
import { setSelectedListingId, toggleDetailDrawer } from "@/store/listingsSlice";
import type { Listing } from "@/lib/types";
import { Button, Typography } from "@mui/material";
import "leaflet/dist/leaflet.css";
import { useMap } from "react-leaflet";

const MapContainer = dynamic(() => import("react-leaflet").then((m) => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then((m) => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then((m) => m.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then((m) => m.Popup), { ssr: false });

function PopupContent({ listing }: { listing: Listing }) {
  const dispatch = useDispatch();
  return (
    <div className="min-w-64 space-y-3 p-2">
      <Typography variant="subtitle2" className="font-bold text-slate-800">
        {listing.title}
      </Typography>
      <Typography variant="h6" className="font-bold text-blue-600">
        {(listing.price || 0).toLocaleString("tr-TR")} ₺
      </Typography>
      <div className="text-sm text-slate-700 space-y-2 bg-slate-50 p-3 rounded-lg">
        <div className="flex items-start gap-2">
          <span className="font-semibold text-slate-600">Adres:</span>
          <span>
            {listing.city}, {listing.district}, {listing.neighborhood}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div>
            <span className="font-semibold text-slate-600">m²:</span> {listing.size} m²
          </div>
          <div>
            <span className="font-semibold text-slate-600">Rayiç:</span>{" "}
            {listing.unitPrice ? listing.unitPrice.toLocaleString("tr-TR") : "-"} ₺/m²
          </div>
        </div>
        <div>
          <span className="font-semibold text-slate-600">Tarih:</span>{" "}
          {listing.date ? listing.date.slice(0, 10) : "-"}
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {(listing.badges || []).slice(0, 6).map((b) => (
          <span
            key={b.label}
            className={
              b.status === "in"
                ? "bg-emerald-100 text-emerald-700 text-xs px-2.5 py-1 rounded-md font-medium border border-emerald-200"
                : "bg-red-100 text-red-700 text-xs px-2.5 py-1 rounded-md font-medium border border-red-200"
            }
          >
            {b.label}
          </span>
        ))}
      </div>
      <Button
        variant="contained"
        size="small"
        onClick={() => {
          dispatch(setSelectedListingId(listing.id));
          dispatch(toggleDetailDrawer(true));
        }}
        fullWidth
        sx={{
          borderRadius: "8px",
          textTransform: "none",
          fontWeight: 600,
          boxShadow: "0 2px 8px rgba(59,130,246,0.3)",
        }}
      >
        Detay Görüntüle
      </Button>
    </div>
  );
}

function FlyToSelected({
  data,
  selectedId,
}: {
  data: Listing[];
  selectedId: string | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (!selectedId) return;
    const hit = data.find((d) => d.id === selectedId);
    if (!hit) return;

    const lat = Number(hit.lat);
    const lng = Number(hit.lng);
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      map.flyTo([lat, lng], 14, { animate: true, duration: 1 });
    }
  }, [selectedId, data, map]);

  return null;
}

export default function MapView() {
  const [leafletReady, setLeafletReady] = useState(false);
  const [L, setL] = useState<any>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const leaflet = await import("leaflet");
      if (!alive) return;
      setL(leaflet);
      setLeafletReady(true);
    })();
    return () => {
      alive = false;
    };
  }, []);

  if (!leafletReady || !L) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-slate-100">
        <span className="text-slate-500 text-sm">Harita yükleniyor...</span>
      </div>
    );
  }

  return <MapViewInner L={L} />;
}

function MapViewInner({ L }: { L: any }) {
  const { data, selectedListingId } = useSelector((s: RootState) => s.listings);
  const dispatch = useDispatch();

  const center = useMemo(() => ({ lat: 39, lng: 35 }), []);

  const defaultIcon = useMemo(
    () =>
      L.icon({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41],
      }),
    [L]
  );

  const redIcon = useMemo(
    () =>
      L.icon({
        iconUrl:
          "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41],
      }),
    [L]
  );

  return (
    <MapContainer
      center={center}
      zoom={6}
      style={{ height: "100%", width: "100%" }}
      className="h-full w-full"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      <FlyToSelected data={data} selectedId={selectedListingId} />

      {data.map((l) => (
        <Marker
          key={l.id}
          position={[l.lat, l.lng]}
          icon={selectedListingId === l.id ? redIcon : defaultIcon}
          eventHandlers={{
            click: () => dispatch(setSelectedListingId(l.id)),
          }}
        >
          <Popup>
            <PopupContent listing={l} />
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}