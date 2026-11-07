import { MAX_BODY_BYTES } from "@/constants";
import { formatBytes } from "@/utils/format-bytes";
import { getByteSize } from "@/utils/get-byte-size";

interface UseSourcePaneParams {
  code: string;
}

export const useSourcePane = ({ code }: UseSourcePaneParams) => {
  const sizeLabel = `${formatBytes(getByteSize(code))} / ${formatBytes(MAX_BODY_BYTES)}`;

  return {
    state: { sizeLabel },
  };
};
