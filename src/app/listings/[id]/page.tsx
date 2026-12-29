
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  MessageCircle,
  ShieldCheck,
  MapPin,
  Clock,
  Heart,
  Share2,
  Package,
  User,
  CheckCircle,
} from "lucide-react";
import { useState } from "react";

const products = [
  {
    id: "1",
    name: "University Textbooks",
    price: 1500,
    category: "Books",
    condition: "Good",
    description:
      "A collection of useful university textbooks. All books are in good condition and have been maintained carefully. Perfect for students looking for affordable study materials.",
    location: "University Campus",
    seller: "Ali Ahmed",
    date: "Recently posted",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=900",
  },
  {
    id: "2",
    name: "Student Laptop",
    price: 45000,
    category: "Electronics",
    condition: "Good",
    description:
      "A laptop suitable for university assignments, programming and everyday student work. Works properly and is ready for use.",
    location: "University Campus",
    seller: "Usman Khan",
    date: "Recently posted",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900",
  },
  {
    id: "3",
    name: "Study Stationery",
    price: 800,
    category: "Stationery",
    condition: "Like New",
    description:
      "A stationery bundle containing essential study supplies. Great for students who want affordable stationery.",
    location: "University Campus",
    seller: "Sara Ahmed",
    date: "Recently posted",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900",
  },
  {
    id: "4",
    name: "Student Backpack",
    price: 2000,
    category: "Accessories",
    condition: "Good",
    description:
      "A spacious backpack for university students. Suitable for carrying books, notebooks and everyday essentials.",
    location: "University Campus",
    seller: "Hassan Ali",
    date: "Recently posted",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900",
  },
  {
    id: "5",
    name: "Scientific Calculator",
    price: 1800,
    category: "Electronics",
    condition: "Like New",
    description:
      "A scientific calculator useful for mathematics, engineering and university assignments.",
    location: "University Campus",
    seller: "Ahmed Raza",
    date: "Recently posted",
    image:
      "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=900",
  },
  {
    id: "6",
    name: "Desk Lamp",
    price: 1200,
    category: "Hostel Essentials",
    condition: "Good",
    description:
      "A useful desk lamp for comfortable studying during late-night study sessions.",
    location: "University Campus",
    seller: "Hamza",
    date: "Recently posted",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900",
  },
  {
    id: "7",
    name: "Programming Books",
    price: 2200,
    category: "Books",
    condition: "Good",
    description:
      "Programming books suitable for beginners learning software development and computer science.",
    location: "University Campus",
    seller: "Bilal Ahmed",
    date: "Recently posted",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=900",
  },
  {
    id: "8",
    name: "Sports Shoes",
    price: 3500,
    category: "Sports",
    condition: "Like New",
    description:
      "Comfortable sports shoes suitable for everyday activities and sports.",
    location: "University Campus",
    seller: "Usama",
    date: "Recently posted",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
  },
];

export default function ListingDetailsPage() {
  const params = useParams<{ id: string }>();
  const [favorite, setFavorite] = useState(false);

  const product = products.find(
    (item) => item.id === params.id
  );

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="text-center">
          <Package size={55} className="mx-auto text-slate-400" />
          <h1 className="mt-5 text-3xl font-bold">
            Product Not Found
          </h1>
          <p className="mt-3 text-slate-500">
            This product may have been removed.
          </p>
          <Link
            href="/listings"
            className="mt-6 inline-block rounded-lg bg-blue-950 px-6 py-3 font-semibold text-white"
          >
            Back to Listings
          </Link>
        </div>
      </main>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Hi ${product.seller}, I am interested in your ${product.name} listed on CampusMart. Is it still available?`
  );

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-2xl font-extrabold text-blue-950">
            CampusMart<span className="text-orange-500">.</span>
          </Link>

          <Link
            href="/listings"
            className="font-semibold text-slate-600 hover:text-orange-500"
          >
            Browse Listings
          </Link>
        </div>
      </nav>

      {/* Main content */}
      <section className="mx-auto max-w-7xl px-6 py-10">

        <Link
          href="/listings"
          className="mb-8 inline-flex items-center gap-2 font-semibold text-slate-600 hover:text-orange-500"
        >
          <ArrowLeft size={18} />
          Back to Listings
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

          {/* Product image */}
          <div>
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <img
                src={product.image}
                alt={product.name}
                className="h-[350px] w-full object-cover md:h-[500px]"
              />
            </div>

            <div className="mt-5 flex gap-3">
              <button
                onClick={() => setFavorite(!favorite)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl border bg-white py-3 font-semibold ${
                  favorite
                    ? "border-red-300 text-red-600"
                    : "text-slate-700"
                }`}
              >
                <Heart
                  size={19}
                  fill={favorite ? "currentColor" : "none"}
                />
                {favorite ? "Saved" : "Save Item"}
              </button>

              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: product.name,
                      url: window.location.href,
                    });
                  } else {
                    navigator.clipboard.writeText(
                      window.location.href
                    );
                  }
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border bg-white py-3 font-semibold text-slate-700"
              >
                <Share2 size={19} />
                Share
              </button>
            </div>
          </div>

          {/* Product information */}
          <div>

            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
                {product.category}
              </span>

              <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                {product.condition}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold text-blue-950 md:text-4xl">
              {product.name}
            </h1>

            <p className="mt-4 text-3xl font-extrabold text-orange-600">
              Rs. {product.price.toLocaleString("en-PK")}
            </p>

            <div className="mt-6 rounded-xl border bg-white p-5">
              <h2 className="text-xl font-bold">
                Product Description
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                {product.description}
              </p>
            </div>

            {/* Additional information */}
            <div className="mt-5 space-y-4 rounded-xl border bg-white p-5">
              <div className="flex items-center gap-3">
                <MapPin className="text-orange-500" />
                <div>
                  <p className="text-sm text-slate-500">Location</p>
                  <p className="font-semibold">{product.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="text-orange-500" />
                <div>
                  <p className="text-sm text-slate-500">Posted</p>
                  <p className="font-semibold">{product.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-600" />
                <div>
                  <p className="text-sm text-slate-500">Condition</p>
                  <p className="font-semibold">{product.condition}</p>
                </div>
              </div>
            </div>

            {/* Seller information */}
            <div className="mt-5 rounded-xl border bg-white p-5">
              <h2 className="text-xl font-bold">Seller Information</h2>

              <div className="mt-5 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
                  <User size={28} className="text-blue-950" />
                </div>

                <div>
                  <p className="font-bold">{product.seller}</p>
                  <p className="text-sm text-slate-500">
                    CampusMart Student Seller
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-800">
                <ShieldCheck size={20} className="shrink-0" />
                <p>
                  Always meet in a safe public campus location
                  and inspect the product before payment.
                </p>
              </div>
            </div>

            {/* Contact seller */}
            <a
              href={`https://wa.me/?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-green-600 py-4 text-lg font-bold text-white transition hover:bg-green-700"
            >
              <MessageCircle size={23} />
              Contact Seller on WhatsApp
            </a>

            <p className="mt-3 text-center text-xs text-slate-500">
              Demo contact link. Real seller phone numbers will be
              connected when we implement authentication and the database.
            </p>

          </div>
        </div>
      </section>

      <footer className="mt-16 bg-blue-950 px-6 py-8 text-center text-white">
        <h2 className="text-xl font-bold">CampusMart.</h2>
        <p className="mt-2 text-sm text-blue-200">
          Making student life more affordable.
        </p>
      </footer>
    </main>
  );
}
