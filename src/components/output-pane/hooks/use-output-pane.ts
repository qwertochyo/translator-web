import { useEffect, useState } from "react";

import { toast } from "@/components/ui/toast";
import { START_SERVER_COMMAND, ToastType } from "@/constants";
import { formatLineCount } from "@/utils/format-line-count";

const COPY_FEEDBACK_MS = 2000;
const DOWNLOAD_FILE_NAME = "main.c";

const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    toast.add({
      type: ToastType.ERROR,
      title: "Не удалось скопировать",
      description: "Браузер не дал доступ к буферу обмена",
    });
    return false;
  }
};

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

    const isSuccess = await copyToClipboard(output);
    if (!isSuccess) {
      return;
    }

    setIsCopied(true);
    toast.add({
      type: ToastType.SUCCESS,
      title: "Код на C скопирован",
      description: `${formatLineCount(output.trimEnd().split("\n").length)} в буфере обмена`,
    });
  };

  const handleCopyCommand = async () => {
    const isSuccess = await copyToClipboard(START_SERVER_COMMAND);
    if (!isSuccess) {
      return;
    }

    toast.add({
      type: ToastType.SUCCESS,
      title: "Команда скопирована",
      description: "Вставьте её в терминал в папке backend",
    });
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
    functions: { handleCopy, handleCopyCommand, handleDownload },
  };
};
