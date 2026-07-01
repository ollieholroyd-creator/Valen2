"use client";

import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { platforms } from "@/lib/data";
import { useProducts } from "@/lib/useProducts";

const platformGradients: Record<string, string> = {
  tiktok: "from-[#FF0050]/10 to-[#00F2EA]/5",
  instagram: "from-[#E1306C]/10 to-[#833AB4]/5",
  youtube: "from-[#FF0000]/10 to-transparent",
  pinterest: "from-[#E60023]/10 to-transparent",
  facebook: "from-[#1877F2]/10 to-transparent",
};

const platformIcons: Record<string, string> = {
  tiktok: "♪",
  instagram: "📷",
  youtube: "▶",
  pinterest: "📌",
  facebook: "👥",
};

export default function PlatformsPage() {
  const { products } = useProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-2">Where I create</p>
        <h1 className="text-4xl font-black text-text mb-3">📲 Shop by platform</h1>
        <p className="text-text-secondary max-w-xl">
          Came here from one of my videos or posts? Jump straight to everything I've featured on that
          channel — no scrolling required.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {platforms.map((platform) => {
          const count = products.filter((p) => p.platforms.includes(platform.id)).length;
          return (
            <Link
              key={platform.id}
              href={`/platforms/${platform.id}`}
              className={`group relative bg-gradient-to-br ${platformGradients[platform.id]} border-2 border-border rounded-3xl p-7 hover:border-white/20 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden`}
            >
              <div className="absolute inset-0 bg-surface-2 -z-10 rounded-3xl" />
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl border border-white/10"
                  style={{ backgroundColor: platform.color + "22" }}
                >
                  {platformIcons[platform.id]}
                </div>
                {count > 0 && (
                  <span className="text-xs font-bold bg-white/10 text-white px-2.5 py-1 rounded-full">
                    {count} {count === 1 ? "product" : "products"}
                  </span>
                )}
              </div>
              <h2 className="text-xl font-bold text-text mb-1 group-hover:text-white transition-colors">
                {platform.label}
              </h2>
              <p className="text-sm text-text-muted mb-4">{platform.handle}</p>
              <div className="flex items-center justify-between pt-3 border-t border-white/5">
                <span className="text-sm text-text-secondary flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  Shop this platform
                </span>
                <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-white group-hover:translate-x-1 transition-all duration-200" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
