import { ServerStatus } from "@/constants";
import { useHealth } from "@/hooks/use-health";

export const useStatusBar = () => {
  const healthQuery = useHealth();

  const serverStatus: ServerStatus = healthQuery.isSuccess
    ? ServerStatus.ONLINE
    : healthQuery.isError
      ? ServerStatus.OFFLINE
      : ServerStatus.CHECKING;

  return {
    state: { serverStatus },
    queries: { health: healthQuery },
  };
};
