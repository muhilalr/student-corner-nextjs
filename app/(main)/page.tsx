import { connection } from "next/server";

import HomeContent from "@/components/home-content";
import { getSubjekMateriItems } from "@/lib/subjek-materi";

export default async function Home() {
  await connection();

  const edukasiItems = await getSubjekMateriItems();

  return <HomeContent edukasiItems={edukasiItems} />;
}
