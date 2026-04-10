import { MOCK_TRADES } from "@/data/mock-trades";
import Trades from "@/pages/Trades";

export default function TradesPage() {
  return <Trades initialData={MOCK_TRADES} />;
}