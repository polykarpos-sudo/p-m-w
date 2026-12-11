import { useMemo, useState } from "react";
import { useWallet } from "@crossmint/client-sdk-react-ui";
import { ArrowDownLeft, ArrowUpRight, Download, RefreshCw } from "lucide-react";
import { useActivityFeed, type ActivityEvent } from "@/hooks/useActivityFeed";

type Direction = "all" | "sent" | "received";
function isOutgoing(event: ActivityEvent, address?: string) {
  if (event.type.includes("yield-enter")) return true;
  if (event.type.includes("yield-exit")) return false;
  return !!address && event.from_address.toLowerCase() === address.toLowerCase();
}
function csvCell(value: string) {
  const safe = /^[\s\t\r\n]*[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}
export function ActivityFeed() {
  const { data, isLoading, error, refetch } = useActivityFeed();
  const { wallet } = useWallet();
  const [direction, setDirection] = useState<Direction>("all");
  const [period, setPeriod] = useState("all");
  const events = data?.events || [];
  const filtered = useMemo(
    () =>
      events.filter((event) => {
        const outgoing = isOutgoing(event, wallet?.address);
        if ((direction === "sent" && !outgoing) || (direction === "received" && outgoing))
          return false;
        if (period !== "all" && event.timestamp < Date.now() - Number(period) * 86400000)
          return false;
        return true;
      }),
    [events, direction, period, wallet?.address]
  );
  function downloadStatement() {
    const rows = [
      ["Date (UTC)", "Direction", "Type", "Amount", "Asset", "From", "To"],
      ...filtered.map((event) => [
        Number.isFinite(event.timestamp) ? new Date(event.timestamp).toISOString() : "",
        isOutgoing(event, wallet?.address) ? "Sent" : "Received",
        event.type,
        event.amount,
        event.token_symbol || "",
        event.from_address,
        event.to_address || "",
      ]),
    ];
    const blob = new Blob([rows.map((row) => row.map(csvCell).join(",")).join("\r\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "wallet-activity-base-sepolia.csv";
    link.click();
    URL.revokeObjectURL(url);
  }
  return (
    <section id="activity" className="border-border bg-card min-w-0 rounded-2xl border p-6 md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Transaction history</h2>
          <p className="text-muted-foreground mt-1 text-sm">Your recent wallet activity</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => refetch()}
            aria-label="Refresh transactions"
            className="border-border hover:bg-muted rounded-full border p-2.5"
          >
            <RefreshCw size={16} />
          </button>
          <button
            onClick={downloadStatement}
            disabled={isLoading || !!error || filtered.length === 0}
            className="action-button border-border text-foreground hover:bg-muted border"
          >
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <label className="text-muted-foreground text-sm">
          Type{" "}
          <select
            value={direction}
            onChange={(e) => setDirection(e.target.value as Direction)}
            className="border-border bg-card text-foreground ml-2 rounded-lg border px-3 py-2 text-sm"
          >
            <option value="all">All activity</option>
            <option value="sent">Sent</option>
            <option value="received">Received</option>
          </select>
        </label>
        <label className="text-muted-foreground text-sm">
          Period{" "}
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="border-border bg-card text-foreground ml-2 rounded-lg border px-3 py-2 text-sm"
          >
            <option value="all">All time</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
        </label>
      </div>
      <p className="text-muted-foreground mt-4 text-xs leading-relaxed">
        Showing the activity returned by connected services, not necessarily a complete history. CSV
        includes only the currently loaded and filtered entries.
      </p>
      <div className="border-border mt-4 border-t">
        {isLoading ? (
          <p className="text-muted-foreground py-12 text-center text-sm">Loading activity…</p>
        ) : error ? (
          <p role="alert" className="text-destructive py-12 text-center text-sm">
            Unable to load activity. Try refreshing.
          </p>
        ) : !filtered.length ? (
          <div className="flex flex-col items-center py-14 text-center">
            <span className="bg-muted text-muted-foreground flex h-12 w-12 items-center justify-center rounded-full">
              <ArrowDownLeft size={20} />
            </span>
            <p className="mt-4 text-sm font-semibold">No activity to show</p>
            <p className="text-muted-foreground mt-1 max-w-xs text-sm leading-relaxed">
              Transactions matching your filters will appear here.
            </p>
          </div>
        ) : (
          <ul className="divide-border divide-y">
            {filtered.map((event, index) => {
              const outgoing = isOutgoing(event, wallet?.address);
              return (
                <li key={`${event.timestamp}-${index}`} className="flex items-center gap-3 py-4">
                  <span className="bg-muted flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
                    {outgoing ? <ArrowUpRight size={18} /> : <ArrowDownLeft size={18} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">
                      {event.type.includes("yield")
                        ? "Yield activity"
                        : outgoing
                          ? "Sent USDC"
                          : "Received USDC"}
                    </p>
                    <p className="text-muted-foreground mt-1 text-xs">
                      {Number.isFinite(event.timestamp)
                        ? new Date(event.timestamp).toLocaleString()
                        : "Date unavailable"}
                    </p>
                  </div>
                  <div className="text-right text-sm font-semibold">
                    {outgoing ? "−" : "+"}
                    {event.amount}{" "}
                    <span className="text-muted-foreground text-xs font-normal">
                      {event.token_symbol || ""}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
