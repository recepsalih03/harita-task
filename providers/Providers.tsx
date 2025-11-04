"use client";
import { PropsWithChildren, useEffect, useMemo, useRef, useState } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { makeStore, AppStore, RootState } from "@/store/store";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { fetchListings } from "@/store/listingsSlice";
import { setFilter } from "@/store/filtersSlice";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import qs from "query-string";

function Inner({ children }: PropsWithChildren) {
  const dispatch = useDispatch<any>();
  const filters = useSelector((s: RootState) => s.filters);
  const search = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const parsed = qs.parse(search.toString(), { arrayFormat: "comma" });
    if (Object.keys(parsed).length) {
      dispatch(setFilter(parsed as any));
      dispatch(fetchListings(parsed as any));
    } else {
      dispatch(fetchListings({}));
    }
  }, []);

  useEffect(() => {
    const q = qs.stringify(filters, { arrayFormat: "comma", skipEmptyString: true, skipNull: true });
    const url = q ? `${pathname}?${q}` : `${pathname}`;
    router.replace(url);
    dispatch(fetchListings(filters));
  }, [filters, router, pathname, dispatch]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: { primary: { main: "#2563eb" }, secondary: { main: "#6366f1" } },
      }),
    []
  );

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}

export default function Providers({ children }: PropsWithChildren) {
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }
  return (
    <Provider store={storeRef.current}>
      <Inner>{children}</Inner>
    </Provider>
  );
}