"use client";

import {
  CrossmintProvider,
  CrossmintAuthProvider,
  CrossmintWalletProvider,
} from "@crossmint/client-sdk-react-ui";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();
const chain = process.env.NEXT_PUBLIC_CHAIN_ID as any;

export function Providers({ children }: { children: React.ReactNode }) {
  if (!process.env.NEXT_PUBLIC_CROSSMINT_CLIENT_API_KEY || !chain) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <div role="alert" className="border-border bg-card text-card-foreground max-w-md rounded-2xl border p-6 text-center">
          <h1 className="text-xl font-semibold">Wallet temporarily unavailable</h1>
          <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
            Wallet configuration is missing. Please contact the site administrator.
          </p>
        </div>
      </main>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <CrossmintProvider apiKey={process.env.NEXT_PUBLIC_CROSSMINT_CLIENT_API_KEY || ""}>
        <CrossmintAuthProvider
          authModalTitle="Fintech Starter App"
          loginMethods={["email", "google"]}
          termsOfServiceText={
            <p>
              By continuing, you accept the{" "}
              <a href="https://www.crossmint.com/legal/terms-of-service" target="_blank">
                Wallet's Terms of Service
              </a>
              , and to recieve marketing communications from Crossmint.
            </p>
          }
        >
          <CrossmintWalletProvider
            createOnLogin={{
              chain,
              recovery: { type: "email" },
              signers: [{ type: "device" }],
            }}
          >
            {children}
          </CrossmintWalletProvider>
        </CrossmintAuthProvider>
      </CrossmintProvider>
    </QueryClientProvider>
  );
}
