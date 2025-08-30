"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, User } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import ChatMessage from "@/components/chat-message";
import QuickRequests from "@/components/quick-requests";
import MessageInput from "@/components/message-input";
import { sendMessageAction } from "./actions";
import type { Message } from "@/components/chat-message";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaViewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        id: "init-1",
        text: "Hello! I'm Bloom, your personal hotel assistant. How can I help you today?",
        sender: "assistant",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  }, []);

  useEffect(() => {
    if (scrollAreaViewport.current) {
      scrollAreaViewport.current.scrollTo({
        top: scrollAreaViewport.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      text,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const assistantResponseText = await sendMessageAction(text);

    const assistantMessage: Message = {
      id: crypto.randomUUID(),
      text: assistantResponseText,
      sender: "assistant",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setTimeout(() => {
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-screen max-h-screen bg-background">
      <header className="flex items-center justify-center p-4 border-b bg-primary shadow-md z-10">
        <h1 className="text-xl font-bold text-primary-foreground">
          Bloom Chat Assistant
        </h1>
      </header>
      
      <main className="flex-1 overflow-hidden">
        <ScrollArea className="h-full" viewportRef={scrollAreaViewport}>
          <div className="p-4 md:p-6 space-y-6">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isLoading && (
              <div className="flex items-start gap-4 animate-in-chat">
                <Avatar className="h-8 w-8 bg-accent text-accent-foreground">
                  <AvatarFallback>
                    <Bot className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                <div className="flex items-center gap-2 max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-3 bg-white rounded-tl-none shadow">
                  <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce"></span>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </main>

      <div className="mt-auto bg-background z-10">
        <QuickRequests onQuickRequest={handleSendMessage} isLoading={isLoading} />
        <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
}
