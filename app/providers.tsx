"use client";

import {
  CrossmintProvider,
  CrossmintAuthProvider,
  CrossmintWalletProvider,
} from "@crossmint/client-sdk-react-ui";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();
const apiKey = process.env.NEXT_PUBLIC_CROSSMINT_CLIENT_API_KEY;
const chain = process.env.NEXT_PUBLIC_CHAIN_ID as any;

export function Providers({ children }: { children: React.ReactNode }) {
  if (!apiKey || !chain) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-muted p-6">
        <div role="alert" className="max-w-md rounded-lg border bg-background p-6 text-foreground shadow-sm">
          <h1 className="text-lg font-semibold">Crossmint configuration unavailable</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Wallet services are unavailable because the Crossmint client API key or chain ID is missing.
            Check the project&apos;s environment variables and redeploy or restart the preview.
          </p>
        </div>
      </main>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <CrossmintProvider apiKey={apiKey}>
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
