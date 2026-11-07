import { CircleCheckIcon, CircleXIcon } from "lucide-react";

import {
  Toast,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  toast,
  useToastManager,
} from "@/components/ui/toast";
import { ToastType } from "@/constants";

const ToastList = () => {
  const { toasts } = useToastManager();

  return toasts.map((toastItem) => (
    <Toast key={toastItem.id} toast={toastItem} className="rounded-xl">
      <ToastContent className="items-start px-4 py-3.5">
        {toastItem.type === ToastType.SUCCESS && (
          <CircleCheckIcon
            aria-hidden="true"
            className="mt-0.5 size-4.5 shrink-0 text-success"
          />
        )}
        {toastItem.type === ToastType.ERROR && (
          <CircleXIcon
            aria-hidden="true"
            className="mt-0.5 size-4.5 shrink-0 text-destructive"
          />
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <ToastTitle />
          <ToastDescription className="text-[13px]" />
        </div>
        <ToastClose aria-label="Закрыть уведомление" />
      </ToastContent>
    </Toast>
  ));
};

export const Toaster = () => (
  <ToastProvider toastManager={toast}>
    <ToastPortal>
      <ToastViewport className="bottom-14 sm:right-6 sm:max-w-85">
        <ToastList />
      </ToastViewport>
    </ToastPortal>
  </ToastProvider>
);
