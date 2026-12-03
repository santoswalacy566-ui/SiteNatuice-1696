import { useQuery } from "@tanstack/react-query";
import { orpc } from "../lib/api";

export function useSite() {
  return useQuery({ ...orpc.catalog.site.queryOptions(), staleTime: 30_000 });
}
