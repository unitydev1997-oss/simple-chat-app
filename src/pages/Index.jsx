import { useState } from "react";
import ChatInterface from "@/components/ChatInterface";
import AgentLogsPanel from "@/components/AgentLogsPanel";

const Index = () => {
  const [logs, setLogs] = useState([]);

  const handleLogUpdate = (newLog) => {
    setLogs(prev => [...prev, newLog]);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-[1600px] mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Enterprise AI Assistant
          </h1>
          <p className="text-muted-foreground">
            Professional AI-powered conversation with real-time agent monitoring
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-180px)]">
          <div className="lg:col-span-2">
            <ChatInterface onLogUpdate={handleLogUpdate} />
          </div>
          <div className="lg:col-span-1">
            <AgentLogsPanel logs={logs} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
