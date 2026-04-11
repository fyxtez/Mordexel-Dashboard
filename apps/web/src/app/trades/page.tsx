import Trades from "@/pages/Trades";
import { getTrades } from "@/types/trades-api";

export default async function TradesPage() {
  const trades = await getTrades();

  return <Trades allTrades={trades} />;
}