"use client";
import FilterBar from "@/components/FilterBar";
import TagsBar from "@/components/TagsBar";
import ListingCard from "@/components/ListingCard";
import MapView from "@/components/MapView";
import DetailDrawer from "@/components/DetailDrawer";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

export default function Page() {
  const { data } = useSelector((s: RootState) => s.listings);
  return (
    <div className="h-screen flex bg-linear-to-br from-slate-50 via-slate-50 to-slate-100">
      <div className="w-[480px] min-w-[420px] max-w-[560px] border-r border-slate-200 h-full overflow-y-auto bg-white/95 backdrop-blur-sm shadow-xl">
        <div className="p-6 space-y-5 pb-10">
          <div className="pb-3 border-b border-slate-200">
            <h1 className="text-3xl font-extrabold mb-1 tracking-tight text-slate-900">
              HaritadaBul
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed">
              Emsal verilerini tek panelden takip edip harita üzerinde inceleyin.
            </p>
          </div>
          <FilterBar />
          <TagsBar className="mt-1" />
          <div className="mt-4 space-y-3 pb-6">
            {data.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </div>
      </div>
      <div className="flex-1 h-full relative">
        <MapView />
      </div>
      <DetailDrawer />
    </div>
  );
}