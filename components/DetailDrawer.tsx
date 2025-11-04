"use client";
import { Drawer, Box, Typography, Chip, Stack, IconButton, Divider } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { toggleDetailDrawer } from "@/store/listingsSlice";
import CloseIcon from "@mui/icons-material/Close";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SquareFootIcon from "@mui/icons-material/SquareFoot";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import MeetingRoomIcon from "@mui/icons-material/MeetingRoom";

function formatAgeRange(age?: string) {
  if (!age) return "-";
  if (age === "Yaşı Yok") return "Yaşı yok";
  return age.replace("Arası", "yıl arası");
}

export default function DetailDrawer() {
  const { data, selectedListingId, isDetailDrawerOpen } = useSelector((s: RootState) => s.listings);
  const dispatch = useDispatch();
  const item = data.find((d) => d.id === selectedListingId);

  const handleClose = () => {
    dispatch(toggleDetailDrawer(false));
  };

  return (
    <Drawer
      anchor="right"
      open={isDetailDrawerOpen}
      onClose={handleClose}
      PaperProps={{
        sx: {
          width: "35vw",
          minWidth: 380,
          background: "#ffffff",
        },
      }}
    >
      {item && (
        <Box className="h-full flex flex-col">
          <Box className="p-6 bg-white border-b-4 border-yellow-400">
            <Box display="flex" justifyContent="space-between" alignItems="start" className="mb-3">
              <Typography variant="h5" className="font-bold leading-tight pr-8 text-gray-900">
                {item.title}
              </Typography>
              <IconButton
                onClick={handleClose}
                sx={{
                  color: "#6b7280",
                  bgcolor: "#f3f4f6",
                  "&:hover": { bgcolor: "#e5e7eb" },
                }}
              >
                <CloseIcon />
              </IconButton>
            </Box>

            <Typography variant="h4" className="font-bold text-gray-900">
              {(item.price || 0).toLocaleString("tr-TR")} ₺
            </Typography>
          </Box>

          <Box className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
            <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-yellow-400 space-y-3">
              <div className="flex items-start gap-3">
                <LocationOnIcon sx={{ color: "#6b7280", mt: 0.5 }} />
                <div>
                  <Typography variant="caption" className="text-gray-600 font-medium">
                    Adres
                  </Typography>
                  <Typography variant="body2" className="text-gray-900 font-medium">
                    {item.city}, {item.district}, {item.neighborhood}
                  </Typography>
                </div>
              </div>

              <Divider />

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-2">
                  <SquareFootIcon sx={{ color: "#6b7280", fontSize: 20 }} />
                  <div>
                    <Typography variant="caption" className="text-gray-600 font-medium block">
                      Alan
                    </Typography>
                    <Typography variant="body2" className="text-gray-900 font-semibold">
                      {item.size} m²
                    </Typography>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <SquareFootIcon sx={{ color: "#6b7280", fontSize: 20 }} />
                  <div>
                    <Typography variant="caption" className="text-gray-600 font-medium block">
                      Rayiç
                    </Typography>
                    <Typography variant="body2" className="text-gray-900 font-semibold">
                      {item.unitPrice ? item.unitPrice.toLocaleString("tr-TR") : "-"} ₺/m²
                    </Typography>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <CalendarTodayIcon sx={{ color: "#6b7280", fontSize: 20 }} />
                  <div>
                    <Typography variant="caption" className="text-gray-600 font-medium block">
                      Tarih
                    </Typography>
                    <Typography variant="body2" className="text-gray-900 font-semibold">
                      {item.date ? item.date.slice(0, 10) : "-"}
                    </Typography>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <MeetingRoomIcon sx={{ color: "#6b7280", fontSize: 20 }} />
                  <div>
                    <Typography variant="caption" className="text-gray-600 font-medium block">
                      Oda
                    </Typography>
                    <Typography variant="body2" className="text-gray-900 font-semibold">
                      {item.rooms || "-"}
                    </Typography>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <CalendarTodayIcon sx={{ color: "#6b7280", fontSize: 20 }} />
                  <div>
                    <Typography variant="caption" className="text-gray-600 font-medium block">
                      Bina yaşı
                    </Typography>
                    <Typography variant="body2" className="text-gray-900 font-semibold">
                      {formatAgeRange(item.ageRange)}
                    </Typography>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-yellow-400">
              <Typography variant="subtitle2" className="mb-3 font-semibold text-gray-900">
                Kadastral Bilgiler
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {(item.badges || []).map((b) => (
                  <Chip
                    key={b.label}
                    label={b.label}
                    size="small"
                    sx={{
                      bgcolor: b.status === "in" ? "#f0fdf4" : "#fef2f2",
                      color: b.status === "in" ? "#166534" : "#991b1b",
                      borderRadius: "8px",
                      fontWeight: 500,
                      border: b.status === "in" ? "1px solid #bbf7d0" : "1px solid #fecaca",
                    }}
                  />
                ))}
              </Stack>
            </div>
          </Box>
        </Box>
      )}
    </Drawer>
  );
}