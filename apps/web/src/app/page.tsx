import Overview from "@/pages/overview";
import { getOverview } from "@/types";

export default async function Home() {
  const initialData = await getOverview();

  console.log(initialData);

  return <Overview initialData={initialData} />;
}