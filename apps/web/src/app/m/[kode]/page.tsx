import { notFound } from "next/navigation";
import { getProfil } from "@/lib/auth";
import { normalisasiKode } from "@/lib/kode";
import { createAdminClient } from "@/lib/supabase/admin";
import { tunggal } from "@/lib/supabase/baris";
import IsiManifest from "./isi";

export const dynamic = "force-dynamic";

export default async function ManifestPage({
  params,
}: {
  params: Promise<{ kode: string }>;
}) {
  const { kode } = await params;
  const normal = normalisasiKode(kode);
  const admin = createAdminClient();
  const { data } = await admin
    .from("v_publik_manifest")
    .select("kode")
    .eq("kode", normal)
    .single();
  if (!tunggal<{ kode: string }>(data)) notFound();
  const profil = await getProfil().catch(() => null);
  return <IsiManifest kode={normal} masuk={profil !== null} />;
}
