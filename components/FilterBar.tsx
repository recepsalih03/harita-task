"use client";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { setFilter } from "@/store/filtersSlice";
import { Box, TextField, MenuItem } from "@mui/material";

const DURUM_OPTIONS = [
  { value: "", label: "Hepsi" },
  { value: "Satılık", label: "Satılık" },
  { value: "Kiralık", label: "Kiralık" },
];

const KATEGORI_OPTIONS = [
  { value: "", label: "Hepsi" },
  { value: "Konut", label: "Konut" },
  { value: "İşyeri", label: "İşyeri" },
  { value: "Arsa", label: "Arsa" },
];

const DISTRICTS = [
  { value: "", label: "Tümü" },
  { value: "Fatih", label: "İstanbul / Fatih" },
  { value: "Ataşehir", label: "İstanbul / Ataşehir" },
  { value: "Üsküdar", label: "İstanbul / Üsküdar" },
  { value: "Çankaya", label: "Ankara / Çankaya" },
  { value: "Yenimahalle", label: "Ankara / Yenimahalle" },
  { value: "Bornova", label: "İzmir / Bornova" },
  { value: "Kaş", label: "Antalya / Kaş" },
  { value: "Nilüfer", label: "Bursa / Nilüfer" },
  { value: "Bodrum", label: "Muğla / Bodrum" },
  { value: "Selçuklu", label: "Konya / Selçuklu" },
  { value: "Tepebaşı", label: "Eskişehir / Tepebaşı" },
];

const ROOM_OPTIONS = [
  { value: "", label: "Tümü" },
  { value: "1+0", label: "1+0" },
  { value: "1+1", label: "1+1" },
  { value: "2+1", label: "2+1" },
  { value: "3+1", label: "3+1" },
  { value: "4+1", label: "4+1" },
  { value: "4+2", label: "4+2" },
  { value: "5+1", label: "5+1" },
];

const AGE_OPTIONS = [
  { value: "", label: "Bina yaşı (Tümü)" },
  { value: "0 - 5 Arası", label: "0 - 5 yıl arası" },
  { value: "5 - 10 Arası", label: "5 - 10 yıl arası" },
  { value: "11 - 20 Arası", label: "11 - 20 yıl arası" },
  { value: "Yaşı Yok", label: "Yaşı yok / Arsa" },
];

export default function FilterBar() {
  const dispatch = useDispatch();
  const filters = useSelector((s: RootState) => s.filters);

  return (
    <Box className="bg-white border-2 border-yellow-400 rounded-xl p-5 shadow-sm">
      <div className="grid grid-cols-2 gap-4 items-center">
        <TextField
          select
          size="small"
          label="Durum"
          value={filters.durum ?? ""}
          onChange={(e) =>
            dispatch(
              setFilter({
                durum: e.target.value as "Satılık" | "Kiralık" | "",
              })
            )
          }
          fullWidth
        >
          {DURUM_OPTIONS.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          size="small"
          label="Kategori"
          value={filters.kategori ?? ""}
          onChange={(e) =>
            dispatch(
              setFilter({
                kategori: e.target.value as "Konut" | "İşyeri" | "Arsa" | "",
              })
            )
          }
          fullWidth
        >
          {KATEGORI_OPTIONS.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          size="small"
          label="İlçe"
          value={filters.district ?? ""}
          onChange={(e) => dispatch(setFilter({ district: e.target.value || undefined }))}
          fullWidth
        >
          {DISTRICTS.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          size="small"
          label="Oda"
          value={filters.rooms && filters.rooms[0] ? filters.rooms[0] : ""}
          onChange={(e) => {
            const v = e.target.value;
            if (!v) {
              dispatch(setFilter({ rooms: [] }));
            } else {
              dispatch(setFilter({ rooms: [v] }));
            }
          }}
          fullWidth
        >
          {ROOM_OPTIONS.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          size="small"
          label="Bina yaşı"
          value={filters.ageRange ?? ""}
          onChange={(e) => dispatch(setFilter({ ageRange: e.target.value || undefined }))}
          fullWidth
        >
          {AGE_OPTIONS.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </TextField>
      </div>
    </Box>
  );
}