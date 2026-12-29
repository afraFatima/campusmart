import Link from "next/link";

export default function ListingNotFound() {
  return (
    <div className="space-y-4 py-20 text-center">
      <h1 className="text-3xl font-bold">
        Listing unavailable
      </h1>

      <p>
        This listing was sold or removed.
      </p>

      <Link href="/listings" className="underline">
        Browse other listings
      </Link>
    </div>
  );
}