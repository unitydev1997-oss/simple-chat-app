import { ScrollArea } from "@/components/ui/scroll-area";
import { Activity } from "lucide-react";
import AgentLog from "./AgentLog";

const AgentLogsPanel = ({ logs }) => {
  return (
    <div className="flex flex-col h-full bg-card rounded-lg border border-border shadow-sm">
      <div className="p-4 border-b border-border bg-gradient-to-r from-accent/5 to-primary/5">
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" />
          <div>
            <h2 className="text-lg font-semibold text-foreground">Agent Activity</h2>
            <p className="text-xs text-muted-foreground">Real-time processing logs</p>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4">
        {logs.length === 0 ? (
          <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
            No activity yet. Start a conversation to see logs.
          </div>
        ) : (
          <div className="space-y-1">
            {logs.map((log, index) => (
              <AgentLog key={index} log={log} />
            ))}
          </div>
        )}
      </ScrollArea>

      <div className="p-3 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Total Events</span>
          <span className="font-semibold text-foreground">{logs.length}</span>
        </div>
      </div>
    </div>
  );
};

export default AgentLogsPanel;
