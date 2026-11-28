import { NextResponse } from "next/server";
import { getProfil } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { tunggal, type ManifestRow } from "@/lib/supabase/baris";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const profil = await getProfil();
  if (!profil)
    return NextResponse.json({ ok: false, galat: "belum masuk" }, { status: 401 });
  if (profil.peran !== "BPBD")
    return NextResponse.json({ ok: false, galat: "khusus BPBD" }, { status: 403 });

  const { id } = await params;
  const manifestId = Number(id);
  if (!Number.isInteger(manifestId) || manifestId <= 0)
    return NextResponse.json({ ok: false, galat: "id tidak valid" }, { status: 400 });

  const admin = createAdminClient();
  const { data: mentah } = await admin
    .from("manifest")
    .select("id,kode,posko_id,tim,status")
    .eq("id", manifestId)
    .single();
  const manifest = tunggal<ManifestRow>(mentah);
  if (!manifest)
    return NextResponse.json({ ok: false, galat: "draf tidak ditemukan" }, { status: 404 });
  if (manifest.status !== "DRAFT")
    return NextResponse.json(
      { ok: false, galat: "hanya draf yang bisa dibatalkan" },
      { status: 409 }
    );

  const { error: galatItem } = await admin
    .from("manifest_item")
    .delete()
    .eq("manifest_id", manifestId);
  if (galatItem)
    return NextResponse.json({ ok: false, galat: "gagal membatalkan draf" }, { status: 500 });
  const { error: galatDraf } = await admin
    .from("manifest")
    .delete()
    .eq("id", manifestId);
  if (galatDraf)
    return NextResponse.json({ ok: false, galat: "gagal membatalkan draf" }, { status: 500 });
  return NextResponse.json({ ok: true, kode: manifest.kode });
}
