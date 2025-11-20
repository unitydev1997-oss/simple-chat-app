import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Loader2 } from "lucide-react";
import ChatMessage from "./ChatMessage";
import { useToast } from "@/components/ui/use-toast";

const API_URL = "http://localhost:3000/ask"; // <-- your API endpoint

const ChatInterface = ({ onLogUpdate }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your AI assistant. How can I help you today?", isUser: false }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollRef.current) {
      // ScrollArea might not forward ref to inner container depending on implementation.
      // If your ScrollArea accepts `scrollToBottom()` or similar, use that instead.
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const addLog = (type, action, details) => {
    const timestamp = new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    onLogUpdate?.({ type, action, details, timestamp });
  };

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue("");

    // Append user message locally
    const userMsgObj = { id: Date.now(), text: userMessage, isUser: true };
    setMessages((prev) => [...prev, userMsgObj]);
    addLog("info", "User Message", `Received: "${userMessage}"`);

    setIsLoading(true);
    addLog("info", "Processing", "Sending request to AI API...");

    try {
      const resp = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question: userMessage })
      });

      if (!resp.ok) {
        const text = await resp.text();
        throw new Error(`API returned ${resp.status}: ${text}`);
      }

      const data = await resp.json();
      console.log(data);
      addLog("success",data.decision,data.node);
      addLog("success", "API Response", "Successfully received response from AI");

      // Response shape seen in your example: { decision: "...", node: "...", output: "..." }
      // We'll try to display a useful string from the response. Fallback to stringified JSON.
      let aiText = "";
      if (typeof data.output === "string" && data.output.trim().length > 0) {
        aiText = data.output;
       
      } else if (data.answer) {
        aiText = data.answer;
      } else {
        aiText = JSON.stringify(data);
      }

      // Append AI message
      const aiMsgObj = { id: Date.now() + 1, text: aiText, isUser: false };
      setMessages((prev) => [...prev, aiMsgObj]);

     
    } catch (error) {
      console.error("Chat API error:", error);
      addLog("error", "API Error", error.message || "Failed to get response from AI");
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get response. Please try again."
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-card rounded-lg border border-border shadow-sm">
      <div className="p-4 border-b border-border bg-gradient-to-r from-primary/5 to-accent/5">
        <h2 className="text-lg font-semibold text-foreground">AI Chat Assistant</h2>
        <p className="text-xs text-muted-foreground">Enterprise AI-powered conversation</p>
      </div>

      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-1">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg.text} isUser={msg.isUser} />
          ))}
          {isLoading && (
            <div className="flex gap-3 mb-4 justify-start">
              <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-3">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                <span className="text-sm text-muted-foreground">AI is thinking...</span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-border bg-background/50">
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            disabled={isLoading}
            className="flex-1 bg-background"
          />
          <Button
            onClick={sendMessage}
            disabled={isLoading || !inputValue.trim()}
            size="icon"
            className="bg-primary hover:bg-primary/90"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
