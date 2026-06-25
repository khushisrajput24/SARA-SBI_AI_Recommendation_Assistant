import { useState } from "react";

export const useAdvisor = () => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Namaste! 👋 I'm your SBI AI Advisor.",
    },
  ]);

  const sendMessage = (message: string) => {
    setMessages((prev) => [
      ...prev,
      { role: "user", content: message },
      {
        role: "assistant",
        content:
          "Based on your account behavior, this recommendation aligns with your financial goals.",
      },
    ]);
  };

  return {
    messages,
    sendMessage,
  };
};