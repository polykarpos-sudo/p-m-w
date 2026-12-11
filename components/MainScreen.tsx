import { useEffect, useState } from "react";
import Image from "next/image";
import { useCrossmintAuth, useWallet } from "@crossmint/client-sdk-react-ui";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Moon,
  Plus,
  Settings,
  Sun,
  WalletCards,
} from "lucide-react";
import { DepositModal } from "@/components/deposit";
import { SendFundsModal } from "@/components/send-funds";
import { EarnYieldModal } from "@/components/earn-yield";
import { ActivityFeed } from "@/components/ActivityFeed";
import { NewProducts } from "./NewProducts";
import { DashboardSummary } from "./dashboard-summary";
import { AddContactModal, formatRecipient } from "./quick-send/AddContactModal";
import { useContacts } from "@/hooks/useContacts";
import RainCardFlow from "./cards/RainCardFlow";
import { CARDS_ENABLED } from "@/lib/config";
import { ReceiveDialog } from "./dashboard-summary/ReceiveDialog";
import { SettingsDialog } from "./dashboard-summary/SettingsDialog";

interface MainScreenProps {
  walletAddress?: string;
  topUpAvailable: boolean;
  cardsAvailable: boolean;
}

export function MainScreen({ walletAddress, topUpAvailable, cardsAvailable }: MainScreenProps) {
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showSendModal, setShowSendModal] = useState(false);
  const [showReceive, setShowReceive] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showEarnYieldModal, setShowEarnYieldModal] = useState(false);
  const [showAddContact, setShowAddContact] = useState(false);
  const [showCardManage, setShowCardManage] = useState(false);
  const [hasCard, setHasCard] = useState(false);
  const [dark, setDark] = useState(false);
  const { wallet } = useWallet();
  const { user, logout } = useCrossmintAuth();
  const { contacts, addContact } = useContacts(wallet?.address);
  const [sendRecipient, setSendRecipient] = useState<string | undefined>();
  const stagingReady =
    process.env.NEXT_PUBLIC_CHAIN_ID === "base-sepolia" &&
    !!process.env.NEXT_PUBLIC_CROSSMINT_CLIENT_API_KEY?.startsWith("ck_staging") &&
    wallet?.chain === "base-sepolia";

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    return () => document.documentElement.classList.remove("dark");
  }, [dark]);

  const sendTo = (address?: string) => {
    setSendRecipient(address);
    setShowSendModal(true);
  };

  return (
    <div className="dashboard-shell bg-background text-foreground flex min-h-screen w-full">
      <aside className="border-border bg-card hidden w-60 shrink-0 flex-col border-r px-5 py-7 lg:flex">
        <div className="flex items-center gap-3 px-2">
          <Image
            src="/brand-mark.png"
            alt="Company logo"
            width={42}
            height={42}
            priority
            unoptimized
          />
          <div>
            <div className="text-base font-semibold tracking-tight">Your wallet</div>
            <div className="text-muted-foreground text-xs">Customer dashboard</div>
          </div>
        </div>
        <div className="text-muted-foreground mt-12 px-2 text-xs font-semibold uppercase tracking-widest">
          Workspace
        </div>
        <nav aria-label="Dashboard navigation" className="mt-4 flex flex-col gap-1">
          <a
            href="#overview"
            className="bg-muted flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold"
          >
            <LayoutDashboard size={18} /> Overview
          </a>
          <a
            href="#activity"
            className="text-muted-foreground hover:bg-muted flex items-center gap-3 rounded-xl px-3 py-3 text-sm"
          >
            <WalletCards size={18} /> Transactions
          </a>
          <a
            href="#beneficiaries"
            className="text-muted-foreground hover:bg-muted flex items-center gap-3 rounded-xl px-3 py-3 text-sm"
          >
            <CreditCard size={18} /> Beneficiaries
          </a>
          <button
            onClick={() => setShowSettings(true)}
            className="text-muted-foreground hover:bg-muted flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm"
          >
            <Settings size={18} /> Settings
          </button>
        </nav>
        <div className="border-border bg-background mt-auto rounded-2xl border p-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <span className="bg-primary h-2 w-2 rounded-full" /> Staging environment
          </div>
          <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
            Base Sepolia test funds have no real-world value.
          </p>
        </div>
        <button
          onClick={logout}
          className="text-muted-foreground hover:text-foreground mt-5 flex items-center gap-3 px-3 py-2 text-left text-sm"
        >
          <LogOut size={18} /> Log out
        </button>
      </aside>
      <main id="overview" className="min-w-0 flex-1">
        <header className="border-border bg-card flex min-h-20 items-center justify-between gap-4 border-b px-5 md:px-10">
          <div className="flex items-center gap-3 lg:hidden">
            <Image src="/brand-mark.png" alt="Company logo" width={36} height={36} unoptimized />
            <span className="font-semibold">Your wallet</span>
          </div>
          <div className="text-muted-foreground hidden text-sm lg:block">
            Workspace <span className="mx-2">/</span>{" "}
            <span className="text-foreground font-medium">Overview</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="border-border text-muted-foreground hidden rounded-full border px-3 py-1.5 text-xs font-medium sm:block">
              Base Sepolia · Testnet
            </span>
            <button
              onClick={() => setDark(!dark)}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              className="border-border hover:bg-muted rounded-full border p-2.5"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setShowSettings(true)}
              aria-label="Open profile and settings"
              className="bg-foreground text-background flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold"
            >
              {(user?.email?.[0] || "U").toUpperCase()}
            </button>
          </div>
        </header>
        <div className="mx-auto max-w-7xl px-5 py-8 md:px-10 md:py-10">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-muted-foreground text-sm font-medium">
                Your money, all in one place
              </p>
              <h1 className="mt-1 text-3xl font-semibold tracking-tight md:text-4xl">
                Welcome back<span className="text-primary">.</span>
              </h1>
            </div>
            <span className="border-border bg-card text-muted-foreground rounded-full border px-3 py-1.5 text-xs font-medium lg:hidden">
              Base Sepolia · Testnet
            </span>
          </div>
          {!stagingReady && (
            <div role="alert" className="border-border bg-card mb-5 rounded-xl border p-4 text-sm">
              Wallet actions are disabled because the connected wallet or Crossmint configuration
              could not be confirmed as Base Sepolia staging.
            </div>
          )}
          <DashboardSummary
            onDepositClick={() => setShowDepositModal(true)}
            onSendClick={() => sendTo()}
            onReceiveClick={() => setShowReceive(true)}
            actionsEnabled={stagingReady}
            topUpAvailable={topUpAvailable}
          />
          <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
            <ActivityFeed />
            <div className="flex flex-col gap-6">
              <section id="beneficiaries" className="border-border bg-card rounded-2xl border p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-semibold">Beneficiaries</h2>
                    <p className="text-muted-foreground mt-1 text-sm">People you send to often</p>
                  </div>
                  <button
                    onClick={() => setShowAddContact(true)}
                    className="border-border hover:bg-muted rounded-full border p-2"
                    aria-label="Add beneficiary"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <div className="mt-6 flex flex-col gap-3">
                  {contacts.length ? (
                    contacts.map((contact) => (
                      <button
                        key={contact.id}
                        disabled={!stagingReady}
                        onClick={() => sendTo(contact.address)}
                        className="hover:bg-muted flex items-center gap-3 rounded-xl p-2 text-left disabled:opacity-50"
                      >
                        <span className="bg-muted flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold">
                          {contact.name[0].toUpperCase()}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold">
                            {contact.name}
                          </span>
                          <span className="text-muted-foreground block truncate text-xs">
                            {formatRecipient(contact.address)}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="text-muted-foreground ml-auto shrink-0"
                          size={16}
                        />
                      </button>
                    ))
                  ) : (
                    <div className="bg-muted text-muted-foreground rounded-xl p-4 text-sm leading-relaxed">
                      No beneficiaries yet. Add someone for quicker transfers.
                    </div>
                  )}
                </div>
                <p className="text-muted-foreground mt-4 text-xs leading-relaxed">
                  Saved on this device only; not synced or backed up.
                </p>
              </section>
              <section className="border-border bg-card rounded-2xl border p-6">
                <h2 className="font-semibold">Your wallet, your way</h2>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  Manage your connected wallet and explore available services.
                </p>
                <NewProducts
                  onEarnYieldClick={() => setShowEarnYieldModal(true)}
                  onCardClick={() => setShowCardManage(true)}
                  hasCard={hasCard}
                  cardsAvailable={cardsAvailable && stagingReady}
                />
              </section>
            </div>
          </div>
          <footer className="text-muted-foreground flex flex-wrap items-center justify-between gap-3 py-8 text-xs">
            <span>Powered by Crossmint</span>
            <span>Staging · Base Sepolia</span>
          </footer>
        </div>
      </main>
      <DepositModal
        open={showDepositModal}
        onClose={() => setShowDepositModal(false)}
        walletAddress={walletAddress || ""}
      />
      <SendFundsModal
        open={showSendModal}
        initialRecipient={sendRecipient}
        onClose={() => {
          setShowSendModal(false);
          setSendRecipient(undefined);
        }}
      />
      <ReceiveDialog
        open={showReceive}
        onClose={() => setShowReceive(false)}
        address={wallet?.address}
      />
      <SettingsDialog
        open={showSettings}
        onClose={() => setShowSettings(false)}
        email={user?.email}
        address={wallet?.address}
        onLogout={logout}
        dark={dark}
        onToggleTheme={() => setDark(!dark)}
      />
      {CARDS_ENABLED && cardsAvailable && (
        <RainCardFlow
          showManage={showCardManage}
          onCloseManage={() => setShowCardManage(false)}
          onCardStatusChange={setHasCard}
        />
      )}
      <AddContactModal
        open={showAddContact}
        onClose={() => setShowAddContact(false)}
        onAdd={addContact}
      />
      <EarnYieldModal open={showEarnYieldModal} onClose={() => setShowEarnYieldModal(false)} />
    </div>
  );
}
