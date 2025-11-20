import { CheckCircle2, AlertTriangle, XCircle, Info } from "lucide-react";

const AgentLog = ({ log }) => {
  const getLogIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="h-4 w-4 text-log-success" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-log-warning" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-log-error" />;
      default:
        return <Info className="h-4 w-4 text-log-info" />;
    }
  };

  const getLogBorderColor = (type) => {
    switch (type) {
      case 'success':
        return 'border-log-success/30';
      case 'warning':
        return 'border-log-warning/30';
      case 'error':
        return 'border-log-error/30';
      default:
        return 'border-log-info/30';
    }
  };

  return (
    <div className={`p-3 mb-2 bg-card rounded-lg border-l-4 ${getLogBorderColor(log.type)} animate-in fade-in slide-in-from-right-4 duration-300`}>
      <div className="flex items-start gap-2">
        <div className="mt-0.5">{getLogIcon(log.type)}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between gap-2 mb-1">
            <span className="text-xs font-semibold text-foreground">{log.action}</span>
            <span className="text-xs text-muted-foreground whitespace-nowrap">{log.timestamp}</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{log.details}</p>
        </div>
      </div>
    </div>
  );
};

export default AgentLog;
