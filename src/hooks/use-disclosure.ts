import { useState } from "react";

export const useDisclosure = (initialOpened = false) => {
  const [opened, setOpened] = useState(initialOpened);

  const open = () => setOpened(true);
  const close = () => setOpened(false);

  return { opened, open, close, setOpened };
};
