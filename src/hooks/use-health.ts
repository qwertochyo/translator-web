import { useQuery } from "@tanstack/react-query";

import { getHealth } from "@/api";
import { HEALTH_REFETCH_INTERVAL_MS } from "@/constants";

export const useHealth = () => {
  return useQuery({
    queryKey: ["health"],
    queryFn: getHealth,
    refetchInterval: HEALTH_REFETCH_INTERVAL_MS,
    retry: false,
  });
};
