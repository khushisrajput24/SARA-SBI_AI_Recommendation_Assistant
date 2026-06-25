import { useState } from "react";

export const useVoice = () => {
  const [active, setActive] = useState(false);

  return {
    active,
    start: () => setActive(true),
    stop: () => setActive(false),
  };
};