"use client";

import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Hero } from "@/components/home/Hero";
import { CategoryCards } from "@/components/home/CategoryCards";
import { PlatformCards } from "@/components/home/PlatformCards";
import { useProducts } from "@/lib/useProducts";

export default function HomePage() {
  const { products, loaded } = useProducts();

  const trending = products.filter((p) => p.trending);
  const onSale = products.filter((p) => p.onSale);
  const featured = products.filter((p) => p.featured);
  const latest = [...products]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 6);

  return (
    <>
      <Hero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-24">

        {/* Trending */}
        <section>
          <SectionHeader
            eyebrow="Hot right now"
            title="🔥 Trending"
            description="The products everyone's talking about."
            href="/trending"
          />
          {loaded && <ProductGrid products={trending} />}
        </section>

        {/* On Sale */}
        <section>
          <SectionHeader
            eyebrow="Limited time"
            title="💸 On Sale"
            description="My picks that are currently discounted."
            href="/on-sale"
          />
          {loaded && <ProductGrid products={onSale} />}
        </section>

        {/* Categories */}
        <section>
          <SectionHeader
            eyebrow="Explore"
            title="Browse by Category"
            description="Find recommendations in the areas that matter to you."
            href="/categories"
          />
          <CategoryCards products={products} />
        </section>

        {/* Platforms — highlighted as a primary discovery path */}
        <section>
          <SectionHeader
            eyebrow="Where I create"
            title="📲 Browse by Platform"
            description="Came here from TikTok, Instagram, or YouTube? Jump straight to everything featured on that channel."
            href="/platforms"
          />
          <PlatformCards products={products} />
        </section>

        {/* Featured */}
        <section>
          <SectionHeader
            eyebrow="Editor's choice"
            title="Featured Products"
            description="The products I trust, test, and recommend most."
            href="/search"
          />
          {loaded && <ProductGrid products={featured} />}
        </section>

        {/* Latest */}
        <section>
          <SectionHeader
            eyebrow="Just added"
            title="Latest Recommendations"
            description="My most recent additions to the VALEN collection."
          />
          {loaded && <ProductGrid products={latest} />}
        </section>

      </div>
    </>
  );
}
