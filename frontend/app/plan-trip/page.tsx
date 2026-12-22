
"use client";

import { useState } from "react";
import Link from "next/link";

export default function PlanTrip() {
  const [formData, setFormData] = useState({
    origin: "",
    destination: "",
    departureDate: "",
    returnDate: "",
    travellers: "1",
    budget: "",
    travelStyle: "Balanced",
    preferences: "",
  });

  const [loading, setLoading] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }


  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (formData.returnDate <= formData.departureDate) {
      alert("Return date must be after departure date.");
      return;
    }

    setLoading(true);

    try {
      // Convert travel form data into a natural-language prompt.
      const message = `
        Plan a complete trip using these travel requirements:

        ${Object.entries(formData)
          .map(([key, value]) => `${key}: ${value}`)
          .join("\n")}

        Create a practical, budget-friendly travel itinerary.
        Include suitable flights, hotels, and daily activities.
      `;

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/travel`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message,
            thread_id: null,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Failed to generate travel itinerary."
        );
      }

      console.log("Travel Planner Response:", data);

      // Access generated results
      console.log("Thread ID:", data.thread_id);
      console.log("Answer:", data.ansmer);
      console.log("Flights:", data.flight_results);
      console.log("Hotels:", data.hotel_results);
      console.log("Itinerary:", data.itinerary);
      console.log("LLM Calls:", data.llm_calls);

      alert("Your travel itinerary has been generated!");

    } catch (error) {
      console.error("Travel Planner Error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }


  return (
    <main className="min-h-screen bg-[#080D19] text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <Link href="/" className="text-2xl font-bold">
          Terra<span className="text-emerald-400">Mind</span>
        </Link>

        <Link
          href="/dashboard"
          className="text-sm text-gray-400 transition hover:text-white"
        >
          ← Back to Dashboard
        </Link>
      </nav>

      {/* Page Heading */}
      <section className="mx-auto max-w-5xl px-5 pb-12 pt-14 md:px-8">
        <div className="mb-10 text-center">
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-xs font-semibold text-emerald-400">
            ✦ AI POWERED TRAVEL PLANNER
          </span>

          <h1 className="mt-7 text-3xl font-bold md:text-5xl">
            Plan your next
            <span className="text-emerald-400"> adventure.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400">
            Share your travel requirements. TerraMind&apos;s AI agents
            will collaborate to create a personalized itinerary.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-3xl border border-white/10 bg-[#101827] p-6 md:p-10"
        >

          {/* Locations */}
          <section>
            <h2 className="mb-5 text-lg font-semibold">
              📍 Where are you going?
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Starting Location
                </label>
                <input
                  required
                  name="origin"
                  value={formData.origin}
                  onChange={handleChange}
                  placeholder="e.g. Mumbai, India"
                  className="w-full rounded-xl border border-white/10 bg-[#080D19] px-4 py-3 outline-none transition placeholder:text-gray-600 focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Destination
                </label>
                <input
                  required
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="e.g. Tokyo, Japan"
                  className="w-full rounded-xl border border-white/10 bg-[#080D19] px-4 py-3 outline-none transition placeholder:text-gray-600 focus:border-emerald-400"
                />
              </div>
            </div>
          </section>

          <div className="h-px bg-white/10" />

          {/* Dates */}
          <section>
            <h2 className="mb-5 text-lg font-semibold">
              📅 When are you travelling?
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Departure Date
                </label>
                <input
                  required
                  type="date"
                  name="departureDate"
                  min={today}
                  value={formData.departureDate}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-[#080D19] px-4 py-3 text-white outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Return Date
                </label>
                <input
                  required
                  type="date"
                  name="returnDate"
                  min={formData.departureDate || today}
                  value={formData.returnDate}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-[#080D19] px-4 py-3 text-white outline-none focus:border-emerald-400"
                />
              </div>
            </div>
          </section>

          <div className="h-px bg-white/10" />

          {/* Travellers and Budget */}
          <section>
            <h2 className="mb-5 text-lg font-semibold">
              👥 Travellers and Budget
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Number of Travellers
                </label>

                <select
                  name="travellers"
                  value={formData.travellers}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-[#080D19] px-4 py-3 outline-none focus:border-emerald-400"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Traveller" : "Travellers"}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Total Budget (INR)
                </label>

                <input
                  required
                  type="number"
                  min="1"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  placeholder="e.g. 150000"
                  className="w-full rounded-xl border border-white/10 bg-[#080D19] px-4 py-3 outline-none placeholder:text-gray-600 focus:border-emerald-400"
                />
              </div>
            </div>
          </section>

          <div className="h-px bg-white/10" />

          {/* Travel Style */}
          <section>
            <h2 className="mb-5 text-lg font-semibold">
              ✨ Your Travel Style
            </h2>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {["Budget", "Balanced", "Luxury", "Adventure"].map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, travelStyle: style })
                  }
                  className={`rounded-xl border px-3 py-4 text-sm font-medium transition ${
                    formData.travelStyle === style
                      ? "border-emerald-400 bg-emerald-400/10 text-emerald-400"
                      : "border-white/10 text-gray-400 hover:border-white/30"
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </section>

          {/* Additional Preferences */}
          <section>
            <h2 className="mb-4 text-lg font-semibold">
              💬 Additional Preferences
            </h2>

            <textarea
              name="preferences"
              value={formData.preferences}
              onChange={handleChange}
              rows={4}
              placeholder="Tell us about your interests, preferred activities, food choices, places you want to visit, etc."
              className="w-full resize-none rounded-xl border border-white/10 bg-[#080D19] px-4 py-4 text-sm outline-none placeholder:text-gray-600 focus:border-emerald-400"
            />
          </section>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-emerald-400 py-4 font-bold text-gray-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading
              ? "Preparing your travel requirements..."
              : "✦ Generate My AI Travel Plan"}
          </button>

          <p className="text-center text-xs text-gray-500">
            Powered by TerraMind Multi-Agent Intelligence
          </p>
        </form>
      </section>
    </main>
  );
}
