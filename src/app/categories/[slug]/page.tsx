
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { categories, listings } from "@/src/lib/mock-data";
import { ListingGrid } from "@/src/components/listing-card";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const category = categories.find(
    (item) => item.slug === slug
  );

  return {
    title: category?.name ?? "Category not found",
  };
}

export default async function CategoryPage({
  params,
}: Props) {
  const { slug } = await params;

  const category = categories.find(
    (item) => item.slug === slug
  );

  if (!category) {
    notFound();
  }

  const categoryListings = listings.filter(
    (listing) => listing.category.slug === slug
  );

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        {category.name}
      </h1>

      <ListingGrid listings={categoryListings} />
    </div>
  );
}
