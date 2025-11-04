
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { Listing, Filters } from "@/lib/types";
import qs from "query-string";

export const fetchListings = createAsyncThunk<Listing[], Filters>(
  "listings/fetch",
  async (filters) => {
    const query = qs.stringify(filters, { arrayFormat: "comma", skipEmptyString: true, skipNull: true });
    const res = await fetch(`/api/listings${query ? `?${query}` : ""}`, { cache: "no-store" });
    return await res.json();
  }
);

const slice = createSlice({
  name: "listings",
  initialState: {
    data: [] as Listing[],
    loading: false,
    selectedListingId: null as null | string,
    isDetailDrawerOpen: false,
  },
  reducers: {
    setSelectedListingId: (s, a) => {
      s.selectedListingId = a.payload;
    },
    toggleDetailDrawer: (s, a) => {
      s.isDetailDrawerOpen = a.payload;
    },
  },
  extraReducers: (b) => {
    b.addCase(fetchListings.pending, (s) => {
      s.loading = true;
    })
      .addCase(fetchListings.fulfilled, (s, a) => {
        s.loading = false;
        s.data = a.payload;
        if (a.payload.length && !s.selectedListingId) {
          s.selectedListingId = a.payload[0].id;
        }
      })
      .addCase(fetchListings.rejected, (s) => {
        s.loading = false;
      });
  },
});

export const { setSelectedListingId, toggleDetailDrawer } = slice.actions;
export default slice.reducer;