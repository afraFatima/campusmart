
import Link from "next/link";

const categories = [
  { name: "Books", icon: "📚" },
  { name: "Electronics", icon: "💻" },
  { name: "Stationery", icon: "📝" },
  { name: "Accessories", icon: "🎒" },
  { name: "Hostel Essentials", icon: "🛏️" },
  { name: "Sports", icon: "⚽" },
];

const products = [
  {
    id: "1",
    name: "University Textbooks",
    price: "Rs. 1,500",
    condition: "Good",
    category: "Books",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600",
  },
  {
    id: "2",
    name: "Student Laptop",
    price: "Rs. 45,000",
    condition: "Good",
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
  },
  {
    id: "3",
    name: "Study Stationery",
    price: "Rs. 800",
    condition: "Like New",
    category: "Stationery",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600",
  },
  {
    id: "4",
    name: "Student Backpack",
    price: "Rs. 2,000",
    condition: "Good",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-2xl font-extrabold text-blue-950">
            CampusMart<span className="text-orange-500">.</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link href="/" className="hover:text-orange-500">Home</Link>
            <Link href="/listings" className="hover:text-orange-500">Browse</Link>
            <Link href="/categories/books" className="hover:text-orange-500">Categories</Link>
          </div>

          <Link
            href="/listings/new"
            className="rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600"
          >
            + Sell Item
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-blue-950 px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm">
              🎓 The student marketplace
            </span>

            <h1 className="mt-8 text-4xl font-extrabold leading-tight md:text-6xl">
              Your Campus.
              <br />
              Your Marketplace.
            </h1>

            <p className="mt-6 text-lg text-blue-100">
              Buy, sell and discover affordable essentials
              within your university community.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/listings"
                className="rounded-lg bg-orange-500 px-7 py-4 font-bold text-white hover:bg-orange-600"
              >
                Explore Listings →
              </Link>

              <Link
                href="/listings/new"
                className="rounded-lg border border-white/40 px-7 py-4 font-bold hover:bg-white/10"
              >
                Start Selling
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8">
          <h2 className="text-3xl font-bold">Browse Categories</h2>
          <p className="mt-2 text-slate-500">
            Find everything you need for student life.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href="/listings"
              className="rounded-xl border bg-white p-6 text-center transition hover:-translate-y-1 hover:border-orange-400 hover:shadow-lg"
            >
              <div className="text-4xl">{category.icon}</div>
              <h3 className="mt-3 font-semibold">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">Featured Listings</h2>
            <p className="mt-2 text-slate-500">
              Discover great deals from fellow students.
            </p>
          </div>

          <Link
            href="/listings"
            className="font-semibold text-orange-600 hover:underline"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Link
              href={`/listings/${product.id}`}
              key={product.id}
              className="overflow-hidden rounded-xl border bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-52 w-full object-cover"
              />

              <div className="p-5">
                <span className="text-xs font-semibold uppercase text-orange-600">
                  {product.category}
                </span>

                <h3 className="mt-2 text-lg font-bold">
                  {product.name}
                </h3>

                <p className="mt-2 text-xl font-extrabold text-blue-950">
                  {product.price}
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  Condition: {product.condition}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-bold">CampusMart.</h2>
        <p className="mt-3 text-sm text-blue-200">
          Making student life more affordable.
        </p>
        <p className="mt-6 text-xs text-blue-300">
          © 2026 CampusMart. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
