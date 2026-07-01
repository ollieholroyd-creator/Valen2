"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Product } from "@/lib/types";
import { getProduct } from "@/lib/store";
import { ProductForm } from "@/components/admin/ProductForm";
import Link from "next/link";

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [product, setProduct] = useState<Product | undefined | null>(undefined);

  useEffect(() => {
    const found = getProduct(id);
    setProduct(found ?? null);
  }, [id]);

  if (product === undefined) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center text-text-secondary">
        Loading product…
      </div>
    );
  }

  if (product === null) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center">
        <p className="text-5xl mb-4">🔍</p>
        <h1 className="text-xl font-bold text-text mb-2">Product not found</h1>
        <p className="text-text-secondary text-sm mb-6">
          This product may have been deleted or doesn't exist.
        </p>
        <Link href="/admin" className="text-accent hover:text-accent-bright text-sm font-medium">
          ← Back to products
        </Link>
      </div>
    );
  }

  return <ProductForm existingProduct={product} />;
}
