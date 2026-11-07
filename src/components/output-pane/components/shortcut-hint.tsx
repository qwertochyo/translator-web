import { Kbd } from "@/components/ui/kbd";

const KBD_CLASS_NAME =
  "h-auto border border-b-2 border-input px-1.5 py-px font-mono text-soft";

export const ShortcutHint = () => (
  <>
    <Kbd className={KBD_CLASS_NAME}>Ctrl</Kbd>
    <span>+</span>
    <Kbd className={KBD_CLASS_NAME}>Enter</Kbd>
  </>
);
