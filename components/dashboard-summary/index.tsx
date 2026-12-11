import { ArrowDownLeft, ArrowUpRight, Plus, RefreshCw } from "lucide-react";
import { useBalance } from "@/hooks/useBalance";

interface DashboardSummaryProps {
  onDepositClick: () => void;
  onSendClick: () => void;
  onReceiveClick: () => void;
  actionsEnabled: boolean;
  topUpAvailable: boolean;
}

export function DashboardSummary({
  onDepositClick,
  onSendClick,
  onReceiveClick,
  actionsEnabled,
  topUpAvailable,
}: DashboardSummaryProps) {
  const { balances, isLoading, error, refetch } = useBalance();
  const amount = balances?.usdc?.amount;
  const validAmount = amount !== undefined && amount !== null && Number.isFinite(Number(amount));
  return (
    <section
      aria-labelledby="balance-heading"
      className="border-border bg-card overflow-hidden rounded-2xl border"
    >
      <div className="flex flex-col justify-between gap-8 p-6 md:flex-row md:p-8">
        <div>
          <div className="flex items-center gap-2">
            <h2 id="balance-heading" className="text-muted-foreground text-sm font-medium">
              Total wallet balance
            </h2>
            <button
              onClick={() => refetch()}
              aria-label="Refresh balance"
              className="text-muted-foreground hover:bg-muted rounded-full p-1"
            >
              <RefreshCw size={14} />
            </button>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-4xl font-semibold tracking-tight md:text-5xl">
              {isLoading
                ? "Loading…"
                : error || !validAmount
                  ? "Unavailable"
                  : Number(amount).toLocaleString(undefined, { maximumFractionDigits: 6 })}
            </span>
            {!isLoading && !error && validAmount && (
              <span className="text-muted-foreground text-lg font-medium">USDC</span>
            )}
          </div>
          <p className="text-muted-foreground mt-3 text-sm">Available on Base Sepolia testnet</p>
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <button
            disabled={!actionsEnabled}
            onClick={onSendClick}
            className="action-button bg-foreground text-background hover:opacity-85"
          >
            <ArrowUpRight size={17} /> Send
          </button>
          <button
            disabled={!actionsEnabled}
            onClick={onReceiveClick}
            className="action-button border-border bg-card text-foreground hover:bg-muted border"
          >
            <ArrowDownLeft size={17} /> Receive
          </button>
          <button
            disabled={!actionsEnabled || !topUpAvailable}
            title={
              !topUpAvailable
                ? "Top up requires the existing Crossmint server-side integration"
                : undefined
            }
            onClick={onDepositClick}
            className="action-button border-border bg-card text-foreground hover:bg-muted border"
          >
            <Plus size={17} /> Top up
          </button>
        </div>
      </div>
      {!topUpAvailable && (
        <p className="text-muted-foreground px-6 pb-4 text-xs md:px-8">
          Top up unavailable: the Crossmint server-side integration is not configured for staging.
        </p>
      )}
      <div className="border-border bg-muted/40 border-t px-6 py-5 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold">Currency equivalents</p>
          <p className="text-muted-foreground text-xs">Live exchange-rate integration required</p>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4">
          {["USD", "EUR", "GBP"].map((currency) => (
            <div key={currency} className="border-border border-l pl-4 first:border-0 first:pl-0">
              <div className="text-muted-foreground text-xs font-medium">{currency}</div>
              <div className="mt-1 text-lg font-semibold">—</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
