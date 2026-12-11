import { HomeContent } from "@/app/home";

export default function Home() {
  const topUpAvailable =
    !!process.env.CROSSMINT_SERVER_SIDE_API_KEY &&
    (process.env.CROSSMINT_ENV || "staging") === "staging";
  const cardsAvailable = !!process.env.RAIN_API_KEY;
  return <HomeContent topUpAvailable={topUpAvailable} cardsAvailable={cardsAvailable} />;
}
