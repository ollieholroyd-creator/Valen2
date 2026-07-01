"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { platforms } from "@/lib/data";
import { useProducts } from "@/lib/useProducts";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";

const platformIcons: Record<string, string> = {
  tiktok: "♪",
  instagram: "📷",
  youtube: "▶",
  pinterest: "📌",
  facebook: "👥",
};

export default function PlatformPage() {
  const params = useParams();
  const platformId = params.platform as string;
  const { products, loaded } = useProducts();

  const p = platforms.find((pl) => pl.id === platformId);
  const filtered = products.filter((prod) => prod.platforms.includes(platformId as any));

  if (!p) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-5xl mb-4">🔍</p>
        <h1 className="text-xl font-bold text-text mb-2">Platform not found</h1>
        <Link href="/platforms" className="text-accent hover:text-accent-bright text-sm font-medium">
          ← All platforms
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 flex items-start gap-5">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl border border-white/10 flex-shrink-0"
          style={{ backgroundColor: p.color + "22" }}
        >
          {platformIcons[platformId]}
        </div>
        <SectionHeader
          eyebrow="Platform"
          title={`${p.label} Picks`}
          description={`Every product I've featured on my ${p.label} channel — click through to see the original post or buy on Amazon.`}
          href="/platforms"
          hrefLabel="All platforms"
        />
      </div>
      {loaded && <ProductGrid products={filtered} />}
    </div>
  );
}
