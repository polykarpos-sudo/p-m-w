import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/common/Dialog";
import { BASE_SEPOLIA_CHAIN_ID, USDC_CONTRACT_ADDRESS } from "@/lib/config";

export function ReceiveDialog({
  open,
  onClose,
  address,
}: {
  open: boolean;
  onClose: () => void;
  address?: string;
}) {
  const [amount, setAmount] = useState("");
  const [copied, setCopied] = useState(false);
  const validAmount =
    /^(?:\d+)(?:\.\d{1,6})?$/.test(amount) && Number(amount) > 0 && amount.length <= 30;
  const [whole, fraction = ""] = amount.split(".");
  const units = validAmount
    ? (BigInt(whole) * BigInt(1000000) + BigInt(fraction.padEnd(6, "0"))).toString()
    : "";
  const request =
    address && validAmount
      ? `ethereum:${USDC_CONTRACT_ADDRESS}@${BASE_SEPOLIA_CHAIN_ID}/transfer?address=${address}&uint256=${units}`
      : address || "";
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }
  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!value) {
          setAmount("");
          setCopied(false);
          onClose();
        }
      }}
    >
      <DialogContent className="bg-card text-card-foreground flex max-h-[90vh] flex-col overflow-auto rounded-2xl sm:max-w-md">
        <DialogClose />
        <DialogTitle>Receive USDC</DialogTitle>
        <DialogDescription>
          Only send Base Sepolia testnet USDC to this address. Other networks or assets may be lost.
        </DialogDescription>
        <div className="mx-auto rounded-xl bg-white p-3">
          {address && (
            <QRCodeSVG
              value={request}
              size={180}
              title={validAmount ? "USDC payment request QR code" : "Wallet address QR code"}
            />
          )}
        </div>
        <label htmlFor="request-amount" className="text-sm font-medium">
          Request amount <span className="text-muted-foreground font-normal">(optional, USDC)</span>
        </label>
        <input
          id="request-amount"
          inputMode="decimal"
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
            setCopied(false);
          }}
          placeholder="0.00"
          className="border-border bg-background text-foreground rounded-xl border px-4 py-3"
        />
        {amount && !validAmount && (
          <p role="alert" className="text-destructive text-sm">
            Enter a positive amount with up to 6 decimal places.
          </p>
        )}
        <p className="bg-muted break-all rounded-xl p-3 text-sm">
          {address || "Wallet address unavailable"}
        </p>
        <p className="text-muted-foreground text-xs leading-relaxed">
          {validAmount
            ? "This QR uses an EIP-681 token transfer request. The payer needs a compatible wallet; always verify the network and amount before sending."
            : "Scan to copy your wallet address. Enter an amount to create a payment request."}
        </p>
        <button
          disabled={!address || (!!amount && !validAmount)}
          onClick={() => copy(request)}
          className="action-button bg-foreground text-background justify-center"
        >
          {copied ? "Copied" : validAmount ? "Copy payment request" : "Copy address"}
        </button>
      </DialogContent>
    </Dialog>
  );
}
