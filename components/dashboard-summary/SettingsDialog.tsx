import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/common/Dialog";

export function SettingsDialog({
  open,
  onClose,
  email,
  address,
  onLogout,
  dark,
  onToggleTheme,
}: {
  open: boolean;
  onClose: () => void;
  email?: string;
  address?: string;
  onLogout: () => void;
  dark: boolean;
  onToggleTheme: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent className="bg-card text-card-foreground flex max-h-[90vh] flex-col overflow-auto rounded-2xl sm:max-w-md">
        <DialogClose />
        <DialogTitle>Profile &amp; settings</DialogTitle>
        <DialogDescription>Your connected Crossmint account and wallet.</DialogDescription>
        <div className="divide-border mt-2 flex flex-col divide-y">
          <div className="py-4">
            <div className="text-muted-foreground text-xs">Email</div>
            <div className="mt-1 break-all text-sm font-medium">{email || "Not available"}</div>
          </div>
          <div className="py-4">
            <div className="text-muted-foreground text-xs">Wallet address</div>
            <div className="mt-1 break-all text-sm font-medium">{address || "Not available"}</div>
          </div>
          <div className="flex items-center justify-between gap-3 py-4">
            <div>
              <div className="text-sm font-medium">Appearance</div>
              <div className="text-muted-foreground text-xs">
                {dark ? "Dark" : "Light"} mode for this session
              </div>
            </div>
            <button
              onClick={onToggleTheme}
              className="border-border rounded-full border px-4 py-2 text-sm"
            >
              Switch to {dark ? "light" : "dark"}
            </button>
          </div>
          <div className="py-4">
            <div className="text-sm font-medium">Security settings</div>
            <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
              Sign-in and wallet recovery are managed by Crossmint. Changing security settings here
              requires an additional integration.
            </p>
            <button
              disabled
              className="border-border mt-3 rounded-full border px-4 py-2 text-sm opacity-50"
            >
              Manage security · unavailable
            </button>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="action-button border-border text-foreground hover:bg-muted justify-center border"
        >
          Log out
        </button>
      </DialogContent>
    </Dialog>
  );
}
