
import Link from "next/link";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ id: string }>;
};

const sampleTrip = {
  id: "1",
  destination: "Tokyo, Japan",
  origin: "Mumbai, India",
  departure: "12 January 2027",
  returnDate: "19 January 2027",
  travellers: 2,
  budget: 150000,
  status: "Upcoming",
  summary:
    "Explore the beautiful combination of traditional Japanese culture, modern technology, incredible food and iconic destinations.",
  flights: [
    {
      airline: "Sample Airways",
      route: "Mumbai → Tokyo",
      departure: "12 Jan · 08:30 AM",
      arrival: "12 Jan · 09:00 PM",
      duration: "10h 30m",
      price: "₹45,000",
    },
    {
      airline: "Sample Airways",
      route: "Tokyo → Mumbai",
      departure: "19 Jan · 10:00 AM",
      arrival: "19 Jan · 06:00 PM",
      duration: "10h 30m",
      price: "₹45,000",
    },
  ],
  hotels: [
    {
      name: "Tokyo Central Hotel",
      location: "Shinjuku, Tokyo",
      rating: "4.5/5",
      price: "₹6,000 / night",
      description: "Convenient location with easy access to public transport.",
    },
    {
      name: "Sakura Stay",
      location: "Asakusa, Tokyo",
      rating: "4.3/5",
      price: "₹4,500 / night",
      description: "Comfortable accommodation near traditional attractions.",
    },
  ],
  itinerary: [
    {
      day: "Day 01",
      date: "12 January",
      title: "Arrival in Tokyo",
      activities: [
        "Arrive in Tokyo and complete airport formalities.",
        "Transfer to your accommodation.",
        "Explore the local neighbourhood.",
        "Enjoy a traditional Japanese dinner.",
      ],
    },
    {
      day: "Day 02",
      date: "13 January",
      title: "Discover Traditional Tokyo",
      activities: [
        "Visit Senso-ji Temple.",
        "Explore Nakamise Shopping Street.",
        "Discover traditional Japanese culture.",
        "Enjoy local street food.",
      ],
    },
    {
      day: "Day 03",
      date: "14 January",
      title: "Modern Tokyo Experience",
      activities: [
        "Explore Shibuya Crossing.",
        "Visit Shibuya Sky.",
        "Explore Harajuku.",
        "Experience Tokyo nightlife.",
      ],
    },
    {
      day: "Day 04",
      date: "15 January",
      title: "Technology and Shopping",
      activities: [
        "Explore Akihabara.",
        "Visit electronics and anime stores.",
        "Discover Japanese gaming culture.",
        "Enjoy dinner in the city.",
      ],
    },
    {
      day: "Day 05",
      date: "16 January",
      title: "Nature and Relaxation",
      activities: [
        "Visit Ueno Park.",
        "Explore local museums.",
        "Discover Japanese gardens.",
        "Enjoy a relaxing evening.",
      ],
    },
    {
      day: "Day 06",
      date: "17 January",
      title: "Explore More of Tokyo",
      activities: [
        "Visit the Imperial Palace area.",
        "Explore Ginza shopping district.",
        "Discover Japanese cuisine.",
        "Enjoy your final full day in Tokyo.",
      ],
    },
    {
      day: "Day 07",
      date: "18 January",
      title: "Final Tokyo Experience",
      activities: [
        "Visit a local market.",
        "Purchase souvenirs.",
        "Explore nearby attractions.",
        "Prepare for departure.",
      ],
    },
    {
      day: "Day 08",
      date: "19 January",
      title: "Return Journey",
      activities: [
        "Check out from the hotel.",
        "Transfer to the airport.",
        "Return to Mumbai.",
      ],
    },
  ],
};

const budgetItems = [
  { label: "Flights", amount: 90000 },
  { label: "Accommodation", amount: 35000 },
  { label: "Food", amount: 12000 },
  { label: "Local Transport", amount: 8000 },
  { label: "Activities", amount: 5000 },
];

const formatCurrency = (amount: number) =>
  `₹${amount.toLocaleString("en-IN")}`;

export default async function TripDetails({ params }: PageProps) {
  const { id } = await params;

  // Temporary sample data. Replace with FastAPI data later.
  if (id !== sampleTrip.id) {
    notFound();
  }

  const trip = sampleTrip;

  const totalEstimated = budgetItems.reduce(
    (total, item) => total + item.amount,
    0
  );

  return (
    <main className="min-h-screen bg-[#080D19] text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between border-b border-white/10 px-5 py-5 md:px-12">
        <Link href="/" className="text-2xl font-bold">
          Terra<span className="text-emerald-400">Mind</span>
        </Link>

        <Link
          href="/my-trips"
          className="text-sm text-gray-400 transition hover:text-white"
        >
          ← Back to My Trips
        </Link>
      </nav>

      <div className="mx-auto max-w-7xl space-y-12 px-5 py-10 md:px-10">

        {/* Trip Header */}
        <section>
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              {trip.status}
            </span>

            <span className="text-xs text-gray-500">
              Trip ID: #{trip.id}
            </span>
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium text-emerald-400">
                YOUR NEXT ADVENTURE
              </p>

              <h1 className="mt-3 text-4xl font-bold md:text-5xl">
                {trip.destination}
              </h1>

              <p className="mt-4 text-sm text-gray-400">
                {trip.origin} · {trip.departure} – {trip.returnDate}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#101827] p-5">
              <p className="text-xs text-gray-500">Total Trip Budget</p>
              <h2 className="mt-2 text-2xl font-bold text-emerald-400">
                {formatCurrency(trip.budget)}
              </h2>
              <p className="mt-2 text-xs text-gray-500">
                {trip.travellers} Travellers
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-emerald-400/20 bg-gradient-to-r from-[#102C29] to-[#101827] p-7">
            <p className="mb-3 text-sm font-semibold text-emerald-400">
              ✦ AI TRAVEL OVERVIEW
            </p>
            <p className="max-w-4xl text-sm leading-8 text-gray-300">
              {trip.summary}
            </p>
          </div>
        </section>

        {/* Flights */}
        <section>
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Transportation
            </p>
            <h2 className="mt-2 text-2xl font-bold">Flight Details</h2>
          </div>

          <div className="space-y-4">
            {trip.flights.map((flight, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-[#101827] p-6"
              >
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs text-gray-500">
                      {flight.airline}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold">
                      ✈ {flight.route}
                    </h3>
                    <p className="mt-3 text-sm text-gray-400">
                      {flight.departure} → {flight.arrival}
                    </p>
                    <p className="mt-2 text-xs text-gray-500">
                      Duration: {flight.duration}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-xs text-gray-500">Listed sample fare</p>
                    <p className="mt-2 text-xl font-bold text-emerald-400">
                      {flight.price}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Hotels */}
        <section>
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Accommodation
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Hotel Recommendations
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {trip.hotels.map((hotel) => (
              <article
                key={hotel.name}
                className="rounded-2xl border border-white/10 bg-[#101827] p-6"
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-emerald-400/10 text-3xl">
                  🏨
                </div>

                <h3 className="text-lg font-bold">{hotel.name}</h3>

                <p className="mt-2 text-sm text-gray-400">
                  📍 {hotel.location}
                </p>

                <p className="mt-3 text-sm text-gray-400">
                  {hotel.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-sm text-amber-400">
                    ★ {hotel.rating}
                  </span>
                  <span className="text-sm font-semibold text-emerald-400">
                    {hotel.price}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Itinerary */}
        <section>
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Your travel schedule
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              Day-by-Day Itinerary
            </h2>

            <p className="mt-3 text-sm text-gray-400">
              Your personalized travel experience, organized by day.
            </p>
          </div>

          <div className="space-y-5">
            {trip.itinerary.map((day, index) => (
              <article
                key={day.day}
                className="relative rounded-2xl border border-white/10 bg-[#101827] p-6 md:p-8"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-lg bg-emerald-400/10 px-3 py-2 text-xs font-bold text-emerald-400">
                    {day.day}
                  </span>

                  <span className="text-xs text-gray-500">
                    {day.date}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold">
                  {day.title}
                </h3>

                <div className="mt-5 space-y-4">
                  {day.activities.map((activity, activityIndex) => (
                    <div
                      key={activityIndex}
                      className="flex items-start gap-3"
                    >
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />

                      <p className="text-sm leading-6 text-gray-400">
                        {activity}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Budget */}
        <section>
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Financial Overview
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              Estimated Budget Breakdown
            </h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101827] p-6 md:p-8">
            <div className="space-y-6">
              {budgetItems.map((item) => {
                const percentage =
                  (item.amount / totalEstimated) * 100;

                return (
                  <div key={item.label}>
                    <div className="mb-3 flex justify-between gap-3 text-sm">
                      <span className="text-gray-400">
                        {item.label}
                      </span>

                      <span className="font-semibold">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-emerald-400"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
              <span className="font-semibold">Estimated Total</span>

              <span className="text-2xl font-bold text-emerald-400">
                {formatCurrency(totalEstimated)}
              </span>
            </div>

            <p className="mt-3 text-xs text-gray-500">
              Sample budget estimates for UI demonstration only.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-8 text-center text-xs text-gray-500">
          TerraMind © 2026 · Explore the world intelligently.
        </footer>

      </div>
    </main>
  );
}
