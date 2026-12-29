
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  PackageOpen,
} from "lucide-react";

const products = [
  {
    id: "1",
    name: "University Textbooks",
    price: 1500,
    condition: "Good",
    category: "Books",
    description: "Useful textbooks for university students.",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600",
  },
  {
    id: "2",
    name: "Student Laptop",
    price: 45000,
    condition: "Good",
    category: "Electronics",
    description: "Laptop suitable for study and projects.",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
  },
  {
    id: "3",
    name: "Study Stationery",
    price: 800,
    condition: "Like New",
    category: "Stationery",
    description: "Stationery essentials for everyday study.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600",
  },
  {
    id: "4",
    name: "Student Backpack",
    price: 2000,
    condition: "Good",
    category: "Accessories",
    description: "Spacious backpack for university.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
  },
  {
    id: "5",
    name: "Scientific Calculator",
    price: 1800,
    condition: "Like New",
    category: "Electronics",
    description: "Calculator for university assignments.",
    image:
      "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=600",
  },
  {
    id: "6",
    name: "Desk Lamp",
    price: 1200,
    condition: "Good",
    category: "Hostel Essentials",
    description: "A useful lamp for late-night studying.",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
  },
  {
    id: "7",
    name: "Programming Books",
    price: 2200,
    condition: "Good",
    category: "Books",
    description: "Books for programming beginners.",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600",
  },
  {
    id: "8",
    name: "Sports Shoes",
    price: 3500,
    condition: "Like New",
    category: "Sports",
    description: "Comfortable shoes for sports activities.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
];

const categories = [
  "All",
  "Books",
  "Electronics",
  "Stationery",
  "Accessories",
  "Hostel Essentials",
  "Sports",
];

export default function ListingsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [condition, setCondition] = useState("All");

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      const matchesCondition =
        condition === "All" || product.condition === condition;

      return matchesSearch && matchesCategory && matchesCondition;
    });

    if (sort === "low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [search, category, condition, sort]);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-2xl font-extrabold text-blue-950">
            CampusMart<span className="text-orange-500">.</span>
          </Link>

          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-orange-500">
              Home
            </Link>
            <Link
              href="/listings/new"
              className="rounded-lg bg-orange-500 px-4 py-2 font-semibold text-white hover:bg-orange-600"
            >
              + Sell Item
            </Link>
          </div>
        </div>
      </nav>

      {/* Page heading */}
      <section className="bg-blue-950 px-6 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="font-semibold text-orange-400">
            CAMPUS MARKETPLACE
          </p>
          <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">
            Explore Listings
          </h1>
          <p className="mt-4 text-blue-100">
            Find affordable products from fellow students.
          </p>
        </div>
      </section>

      {/* Listings content */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        {/* Search */}
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="flex flex-1 items-center gap-3 rounded-xl border bg-white px-4 py-3">
            <Search className="text-slate-400" size={21} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search books, laptops, stationery..."
              className="w-full bg-transparent outline-none"
            />
          </div>

          <div className="flex items-center gap-3 rounded-xl border bg-white px-4 py-3">
            <ArrowUpDown size={20} className="text-slate-500" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent outline-none"
            >
              <option value="newest">Default order</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category filters */}
        <div className="mt-8">
          <h2 className="mb-4 text-lg font-bold">Categories</h2>

          <div className="flex flex-wrap gap-3">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
                  category === item
                    ? "border-blue-950 bg-blue-950 text-white"
                    : "border-slate-200 bg-white hover:border-orange-400"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Condition filter */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <SlidersHorizontal size={19} className="text-slate-500" />
          <span className="font-semibold">Condition:</span>

          {["All", "Good", "Like New"].map((item) => (
            <button
              key={item}
              onClick={() => setCondition(item)}
              className={`rounded-lg border px-4 py-2 text-sm ${
                condition === item
                  ? "border-orange-500 bg-orange-50 text-orange-700"
                  : "border-slate-200 bg-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="mb-6 mt-12 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Available Products</h2>
            <p className="mt-1 text-sm text-slate-500">
              {filteredProducts.length} products found
            </p>
          </div>
        </div>

        {/* Product grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/listings/${product.id}`}
                className="overflow-hidden rounded-xl border bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-52 w-full object-cover"
                />

                <div className="p-5">
                  <span className="text-xs font-bold uppercase text-orange-600">
                    {product.category}
                  </span>

                  <h3 className="mt-2 text-lg font-bold">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-xl font-extrabold text-blue-950">
                    Rs. {product.price.toLocaleString("en-PK")}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                      {product.condition}
                    </span>

                    <span className="text-sm font-semibold text-blue-700">
                      View Details →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed bg-white px-6 py-20 text-center">
            <PackageOpen
              size={48}
              className="mx-auto text-slate-400"
            />
            <h3 className="mt-4 text-xl font-bold">
              No products found
            </h3>
            <p className="mt-2 text-slate-500">
              Try another search or change your filters.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
                setCondition("All");
                setSort("newest");
              }}
              className="mt-5 rounded-lg bg-blue-950 px-5 py-3 font-semibold text-white"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 px-6 py-8 text-center text-white">
        <h2 className="text-xl font-bold">CampusMart.</h2>
        <p className="mt-2 text-sm text-blue-200">
          Making student life more affordable.
        </p>
      </footer>
    </main>
  );
}
