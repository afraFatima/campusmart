
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Upload,
  Camera,
  CheckCircle,
  Tag,
  IndianRupee,
  FileText,
  Package,
  X,
} from "lucide-react";

export default function NewListingPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function handleImageChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      return;
    }

    setError("");
    setImage(file);

    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !price || !category || !condition ||
        !description.trim() || !location.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    if (Number(price) <= 0) {
      setError("Please enter a valid price.");
      return;
    }

    if (!image) {
      setError("Please upload a product image.");
      return;
    }

    setSuccess(true);
  }

  function resetForm() {
    setName("");
    setPrice("");
    setCategory("");
    setCondition("");
    setDescription("");
    setLocation("");
    setImage(null);
    setPreview("");
    setSuccess(false);
    setError("");
  }

  if (success) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="w-full max-w-lg rounded-2xl border bg-white p-10 text-center shadow-sm">
          <CheckCircle
            size={65}
            className="mx-auto text-green-500"
          />

          <h1 className="mt-6 text-3xl font-extrabold text-blue-950">
            Listing Submitted!
          </h1>

          <p className="mt-4 text-slate-600">
            Your product information has passed the form
            validation. Connect a database to publish it
            permanently on CampusMart.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <button
              onClick={resetForm}
              className="rounded-lg bg-orange-500 px-6 py-3 font-bold text-white hover:bg-orange-600"
            >
              Add Another Product
            </button>

            <Link
              href="/listings"
              className="rounded-lg border px-6 py-3 font-semibold text-slate-700"
            >
              Browse Listings
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-2xl font-extrabold text-blue-950"
          >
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

      {/* Heading */}
      <section className="bg-blue-950 px-6 py-12 text-white">
        <div className="mx-auto max-w-3xl">
          <p className="font-semibold text-orange-400">
            SELL ON CAMPUSMART
          </p>

          <h1 className="mt-3 text-4xl font-extrabold">
            Sell Your Item
          </h1>

          <p className="mt-4 text-blue-100">
            Give your unused items a new home.
            Connect with students and earn money.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="mx-auto max-w-3xl px-6 py-12">

        <Link
          href="/listings"
          className="mb-7 inline-flex items-center gap-2 font-semibold text-slate-600 hover:text-orange-500"
        >
          <ArrowLeft size={18} />
          Back to Listings
        </Link>

        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-2xl border bg-white p-6 shadow-sm md:p-10"
        >

          {/* Product information */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <Package className="text-orange-500" size={25} />
              <h2 className="text-2xl font-bold">
                Product Information
              </h2>
            </div>

            <div className="space-y-5">

              <div>
                <label className="mb-2 block font-semibold">
                  Product Name *
                </label>

                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  maxLength={80}
                  placeholder="e.g. Engineering Mathematics Book"
                  className="w-full rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold">
                  Price (PKR) *
                </label>

                <div className="flex items-center rounded-lg border px-4 focus-within:border-orange-500">
                  <IndianRupee size={19} className="text-slate-400" />

                  <input
                    type="number"
                    min="1"
                    max="100000000"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                    placeholder="Enter your selling price"
                    className="w-full bg-transparent px-3 py-3 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block font-semibold">
                  Category *
                </label>

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                  className="w-full rounded-lg border bg-white px-4 py-3 outline-none focus:border-orange-500"
                >
                  <option value="">Select a category</option>
                  <option>Books</option>
                  <option>Electronics</option>
                  <option>Stationery</option>
                  <option>Accessories</option>
                  <option>Hostel Essentials</option>
                  <option>Sports</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block font-semibold">
                  Product Condition *
                </label>

                <div className="grid grid-cols-2 gap-3">
                  {["Like New", "Good", "Fair", "New"].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCondition(item)}
                      className={`rounded-lg border px-4 py-3 font-semibold transition ${
                        condition === item
                          ? "border-orange-500 bg-orange-50 text-orange-700"
                          : "hover:border-slate-400"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 font-semibold">
                  <FileText size={18} />
                  Description *
                </label>

                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  maxLength={1000}
                  rows={5}
                  placeholder="Describe your product, its features and condition..."
                  className="w-full resize-y rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
                />

                <p className="mt-1 text-right text-xs text-slate-400">
                  {description.length}/1000 characters
                </p>
              </div>
            </div>
          </div>

          <hr />

          {/* Image upload */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <Camera className="text-orange-500" size={25} />
              <h2 className="text-2xl font-bold">
                Product Image
              </h2>
            </div>

            <p className="mb-4 text-sm text-slate-500">
              Upload a clear picture of your product.
              Maximum file size: 5 MB.
            </p>

            {preview ? (
              <div className="relative overflow-hidden rounded-xl border">
                <img
                  src={preview}
                  alt="Product preview"
                  className="h-64 w-full object-contain bg-slate-100"
                />

                <button
                  type="button"
                  onClick={() => {
                    setImage(null);
                    setPreview("");
                  }}
                  className="absolute right-3 top-3 rounded-full bg-white p-2 shadow"
                  aria-label="Remove image"
                >
                  <X size={20} />
                </button>
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 px-6 py-12 text-center transition hover:border-orange-500 hover:bg-orange-50">
                <Upload size={40} className="text-orange-500" />

                <p className="mt-4 font-bold">
                  Click to upload product image
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  PNG, JPG or WEBP · Maximum 5 MB
                </p>

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          <hr />

          {/* Location */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <Tag className="text-orange-500" size={25} />
              <h2 className="text-2xl font-bold">
                Pickup Location
              </h2>
            </div>

            <label className="mb-2 block font-semibold">
              Campus or Area *
            </label>

            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              maxLength={100}
              placeholder="e.g. University Campus, Lahore"
              className="w-full rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="rounded-lg bg-red-50 p-4 text-sm font-medium text-red-700"
            >
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-xl bg-orange-500 py-4 text-lg font-bold text-white transition hover:bg-orange-600"
          >
            Submit Listing →
          </button>

          <p className="text-center text-xs text-slate-500">
            By submitting, you confirm that the product
            information you provided is accurate.
          </p>

        </form>
      </section>

      <footer className="bg-blue-950 px-6 py-8 text-center text-white">
        <h2 className="text-xl font-bold">CampusMart.</h2>
        <p className="mt-2 text-sm text-blue-200">
          Making student life more affordable.
        </p>
      </footer>
    </main>
  );
}
