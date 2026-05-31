import Navbar from "@/components/navbar";
import FooterSection from "@/components/footer";
import { getSubjekMateriItems } from "@/lib/subjek-materi";
import { connection } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();

  const session = await getServerSession(authOptions);
  const edukasiItems = await getSubjekMateriItems();

  return (
    <>
      <Navbar edukasiItems={edukasiItems} user={session?.user} />
      <div className="flex-1 w-full">
        {children}
      </div>
      <FooterSection />
    </>
  );
}
