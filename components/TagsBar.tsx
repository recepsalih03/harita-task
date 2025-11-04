"use client";
import { Chip, Stack, Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { removeRoom, setFilter, clearAll } from "@/store/filtersSlice";
import CloseIcon from "@mui/icons-material/Close";

export default function TagsBar({ className = "" }: { className?: string }) {
  const dispatch = useDispatch();
  const f = useSelector((s: RootState) => s.filters);

  const tags = [
    f.durum && { label: f.durum, onDelete: () => dispatch(setFilter({ durum: undefined })) },
    f.kategori && { label: f.kategori, onDelete: () => dispatch(setFilter({ kategori: undefined })) },
    f.district && { label: `İlçe: ${f.district}`, onDelete: () => dispatch(setFilter({ district: undefined })) },
    ...(f.rooms || []).map((r: string) => ({ label: r, onDelete: () => dispatch(removeRoom(r)) })),
    f.ageRange && {
      label: f.ageRange === "Yaşı Yok" ? "Yaşı yok" : f.ageRange.replace("Arası", "yıl arası"),
      onDelete: () => dispatch(setFilter({ ageRange: undefined })),
    },
  ].filter(Boolean) as { label: string; onDelete: () => void }[];

  if (!tags.length) return null;

  return (
    <div className={className}>
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {tags.map((t) => (
          <Chip
            key={t.label}
            label={t.label}
            onDelete={t.onDelete}
            deleteIcon={<CloseIcon />}
            sx={{
              bgcolor: "rgba(251,146,60,0.15)",
              color: "#9a3412",
              fontWeight: 500,
              borderRadius: "8px",
              border: "1px solid rgba(251,146,60,0.3)",
              "& .MuiChip-deleteIcon": {
                color: "#f97316",
                "&:hover": { color: "#9a3412" },
              },
            }}
          />
        ))}
        <Button
          size="small"
          variant="text"
          onClick={() => dispatch(clearAll())}
          sx={{
            color: "#d97706",
            textTransform: "none",
            fontWeight: 500,
            "&:hover": { bgcolor: "rgba(217,119,6,0.1)" },
          }}
        >
          Tümünü temizle
        </Button>
      </Stack>
    </div>
  );
}