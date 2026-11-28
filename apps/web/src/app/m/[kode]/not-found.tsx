import Link from "next/link";
import { MagnifierIcon } from "@solar-icons/react/linear";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@omnirelief/ui/components/empty";
import { CangkangPublik } from "@/components/cangkang-publik";

export default function ManifestTidakDitemukan() {
  return (
    <CangkangPublik>
      <Empty className="rounded-none border bg-white text-foreground">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <MagnifierIcon aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle>Manifest tidak ditemukan</EmptyTitle>
          <EmptyDescription>
            Kode manifest tidak dikenal. Periksa kembali kode MNF- pada dokumen atau QR.
          </EmptyDescription>
        </EmptyHeader>
        <Link
          href="/transparansi"
          className="mt-4 inline-flex min-h-12 items-center justify-center rounded-none bg-primary px-6 text-sm font-semibold text-primary-foreground"
        >
          Kembali ke Transparansi
        </Link>
      </Empty>
    </CangkangPublik>
  );
}
