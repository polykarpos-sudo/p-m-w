import { ChevronRight, CreditCard, TrendingUp } from "lucide-react";
import { CARDS_ENABLED } from "@/lib/config";

interface NewProductsProps {
  onEarnYieldClick?: () => void;
  onCardClick?: () => void;
  hasCard?: boolean;
  cardsAvailable: boolean;
}
export function NewProducts({ onCardClick, hasCard, cardsAvailable }: NewProductsProps) {
  return (
    <div className="divide-border mt-4 flex flex-col divide-y">
      <button
        disabled={!CARDS_ENABLED || !cardsAvailable}
        onClick={onCardClick}
        className="flex items-center gap-3 py-4 text-left disabled:opacity-50"
      >
        <CreditCard size={18} className="text-muted-foreground shrink-0" />
        <span className="flex-1">
          <span className="block text-sm font-semibold">
            {hasCard ? "Manage card" : "Explore cards"}
          </span>
          <span className="text-muted-foreground mt-1 block text-xs">
            {CARDS_ENABLED && cardsAvailable
              ? "View card options"
              : "Requires the configured card integration"}
          </span>
        </span>
        <ChevronRight size={16} />
      </button>
      <div className="flex items-center gap-3 py-4">
        <TrendingUp size={18} className="text-muted-foreground shrink-0" />
        <span>
          <span className="block text-sm font-semibold">Earn yield</span>
          <span className="text-muted-foreground mt-1 block text-xs">
            Unavailable on Base Sepolia staging
          </span>
        </span>
      </div>
    </div>
  );
}
