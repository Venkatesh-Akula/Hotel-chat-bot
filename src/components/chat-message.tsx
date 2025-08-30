"use client";

import type { FC } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Bot, User } from "lucide-react";

export type Message = {
  id: string;
  text: string;
  sender: "user" | "assistant";
  timestamp: string;
};

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: FC<ChatMessageProps> = ({ message }) => {
  const isAssistant = message.sender === "assistant";

  return (
    <div
      className={cn(
        "flex items-start gap-3 animate-in-chat",
        isAssistant ? "justify-start" : "justify-end"
      )}
    >
      {isAssistant && (
        <Avatar className="h-8 w-8 bg-accent text-accent-foreground">
          <AvatarFallback>
            <Bot className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          "max-w-xs md:max-w-md lg:max-w-lg rounded-xl px-4 py-3",
          isAssistant
            ? "bg-white rounded-bl-none shadow"
            : "bg-primary text-primary-foreground rounded-br-none shadow"
        )}
      >
        <p className="text-sm leading-relaxed">{message.text}</p>
        <p
          className={cn(
            "text-xs mt-2 text-right",
            isAssistant ? "text-muted-foreground/80" : "text-primary-foreground/70"
          )}
        >
          {message.timestamp}
        </p>
      </div>
      {!isAssistant && (
        <Avatar className="h-8 w-8 bg-secondary text-secondary-foreground border">
          <AvatarFallback>
            <User className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
};

export default ChatMessage;
