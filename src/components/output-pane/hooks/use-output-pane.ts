import { useEffect, useState } from "react";

import { toast } from "@/components/ui/toast";
import { ToastType } from "@/constants";
import { formatLineCount } from "@/utils/format-line-count";

const COPY_FEEDBACK_MS = 2000;
const DOWNLOAD_FILE_NAME = "main.c";

interface UseOutputPaneParams {
  output: string | undefined;
}

export const useOutputPane = ({ output }: UseOutputPaneParams) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) {
      return;
    }

    const timeoutId = setTimeout(() => setIsCopied(false), COPY_FEEDBACK_MS);
    return () => clearTimeout(timeoutId);
  }, [isCopied]);

  const handleCopy = async () => {
    if (output === undefined) {
      return;
    }

    try {
      await navigator.clipboard.writeText(output);
      setIsCopied(true);
      toast.add({
        type: ToastType.SUCCESS,
        title: "Код на C скопирован",
        description: `${formatLineCount(output.trimEnd().split("\n").length)} в буфере обмена`,
      });
    } catch {
      toast.add({
        type: ToastType.ERROR,
        title: "Не удалось скопировать",
        description: "Браузер не дал доступ к буферу обмена",
      });
    }
  };

  const handleDownload = () => {
    if (output === undefined) {
      return;
    }

    const url = URL.createObjectURL(new Blob([output], { type: "text/x-c" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = DOWNLOAD_FILE_NAME;
    link.click();
    URL.revokeObjectURL(url);
  };

  return {
    state: { isCopied, hasOutput: output !== undefined },
    functions: { handleCopy, handleDownload },
  };
};
