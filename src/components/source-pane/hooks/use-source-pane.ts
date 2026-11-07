import { MAX_BODY_BYTES } from "@/constants";
import { formatBytes } from "@/utils/format-bytes";

interface UseSourcePaneParams {
  requestSize: number;
}

export const useSourcePane = ({ requestSize }: UseSourcePaneParams) => {
  const sizeLabel = `${formatBytes(requestSize)} / ${formatBytes(MAX_BODY_BYTES)}`;

  return {
    state: { sizeLabel },
  };
};
