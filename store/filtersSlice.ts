import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Filters } from "@/lib/types";

const DEFAULT_FILTERS: Filters = {
  durum: undefined,
  kategori: undefined,
  rooms: [],
  altKategori: undefined,
  district: undefined,
};
const normalizeArray = (val: unknown) =>
  Array.isArray(val) ? val : val ? [val] : [];

const slice = createSlice({
  name: "filters",
  initialState: { ...DEFAULT_FILTERS } as Filters,
  reducers: {
    setFilter: (state, action) => {
      const payload = action.payload;
      payload.rooms = normalizeArray(payload.rooms);
      Object.assign(state, payload);
  },
    addRoom: (state, action: PayloadAction<string>) => {
      state.rooms = state.rooms || [];
      if (!state.rooms.includes(action.payload)) state.rooms.push(action.payload);
    },
    removeRoom: (state, action: PayloadAction<string>) => {
      state.rooms = (state.rooms || []).filter((r) => r !== action.payload);
    },
    clearAll: (state) => {
      state.durum = undefined;
      state.kategori = undefined;
      state.rooms = [];
      state.altKategori = undefined;
      state.district = undefined;
    },
  },
});

export const { setFilter, addRoom, removeRoom, clearAll } = slice.actions;
export default slice.reducer;