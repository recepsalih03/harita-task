"use client";
import { Card, CardContent, Typography, IconButton, Tooltip } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import BedIcon from "@mui/icons-material/Bed";
import AspectRatioIcon from "@mui/icons-material/AspectRatio";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import HomeIcon from "@mui/icons-material/Home";
import type { Listing } from "@/lib/types";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedListingId, toggleDetailDrawer } from "@/store/listingsSlice";
import type { RootState } from "@/store/store";
import type React from "react";

function formatAgeRange(age?: string) {
  if (!age) return "-";
  if (age === "Yaşı Yok") return "Yaşı yok";
  return age.replace("Arası", "yıl arası");
}

export default function ListingCard({ listing }: { listing: Listing }) {
  const dispatch = useDispatch();
  const { selectedListingId } = useSelector((s: RootState) => s.listings);
  const isSelected = listing.id === selectedListingId;

  const focusListing = () => {
    dispatch(setSelectedListingId(listing.id));
  };

  const handleOpenDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(setSelectedListingId(listing.id));
    dispatch(toggleDetailDrawer(true));
  };

  return (
    <Card
      variant="outlined"
      onClick={focusListing}
      className={isSelected ? "border-amber-400 cursor-pointer" : "cursor-pointer"}
      sx={{
        borderWidth: isSelected ? 2 : 1,
        borderColor: isSelected ? "#f59e0b" : "#e5e7eb",
        background: "white",
        transition: "all 0.2s ease-in-out",
        borderRadius: "12px",
        "&:hover": {
          borderColor: "#f59e0b",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          transform: "translateY(-2px)",
        },
      }}
    >
      <CardContent className="flex gap-3 p-3">
        <div className="w-28 h-31 bg-gray-50 rounded-lg shrink-0 flex items-center justify-center border border-gray-200">
          <HomeIcon sx={{ fontSize: 56, color: "#9ca3af" }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-1 gap-3">
            <Typography variant="h6" className="font-bold text-gray-900 text-lg truncate">
              {(listing.price || 0).toLocaleString("tr-TR")}₺
            </Typography>
            <Tooltip title="Detay" arrow>
              <IconButton
                size="small"
                onClick={handleOpenDetails}
                sx={{
                  bgcolor: "#fef3c7",
                  "&:hover": { bgcolor: "#fde68a" },
                }}
              >
                <InfoOutlinedIcon fontSize="small" sx={{ color: "#92400e" }} />
              </IconButton>
            </Tooltip>
          </div>
          <Typography variant="body2" className="text-gray-800 font-medium mb-1 line-clamp-1">
            {listing.title}
          </Typography>
          <Typography variant="body2" className="text-gray-600 text-sm mb-3 line-clamp-1">
            {listing.city}, {listing.district}, {listing.neighborhood}
          </Typography>

          <div className="grid grid-cols-3 mt-2 gap-1">
            {/* oda */}
            <div className="flex items-center justify-center gap-1 bg-gray-50 px-2 py-1 rounded-md border border-gray-200 min-h-[2.3rem]">
              <BedIcon fontSize="inherit" sx={{ color: "#6b7280" }} />
              <span className="font-medium text-sm leading-tight break-all">{listing.rooms || "-"}</span>
            </div>

            <div className="flex items-center justify-center gap-1 bg-gray-50 px-2 py-1 rounded-md border border-gray-200 min-h-[2.3rem]">
              <CalendarMonthIcon fontSize="inherit" sx={{ color: "#6b7280" }} />
              <span className="font-medium text-xs leading-tight wrap-break-word">
                {formatAgeRange(listing.ageRange)}
              </span>
            </div>

            <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-md border border-gray-200 min-h-[2.3rem] justify-start">
              <AspectRatioIcon fontSize="inherit" sx={{ color: "#6b7280" }} />
              <span className="font-medium text-sm leading-tight break-all">{listing.size} m²</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}