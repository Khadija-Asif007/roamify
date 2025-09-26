"use client";
import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <section>
      {/* Hero */}
      <div className="relative w-full h-[520px]">
        <Image src="/home.jpg" alt="Roamify hero" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-start max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight max-w-3xl">
            Discover. Plan. Roam — <span className="text-emerald-300">Your next adventure awaits.</span>
          </h1>
          <p className="mt-4 text-lg text-slate-200 max-w-2xl">
            Curated travel packages, flexible bookings, and local guides — everything you need for a perfect trip.
          </p>
          <div className="mt-6 flex gap-4">
            <a href="/packages" className="bg-emerald-500 text-white px-5 py-3 rounded-md font-medium shadow hover:bg-emerald-600 transition">Explore Packages</a>
            <a href="/contact" className="bg-white text-emerald-600 px-5 py-3 rounded-md font-medium shadow hover:opacity-90 transition">Contact Us</a>
          </div>
        </div>
      </div>

      {/* Quick Features */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-emerald-600 mb-2">Tailored Trips</h3>
          <p className="text-slate-600">Personalized itineraries based on your interests, budget, and timeline.</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-emerald-600 mb-2">Local Guides</h3>
          <p className="text-slate-600">Connect with verified local guides for authentic experiences.</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-emerald-600 mb-2">Easy Booking</h3>
          <p className="text-slate-600">Book flights, stays, and activities in one place with flexible cancellation.</p>
        </div>
      </div>
    </section>
  );
};

export default Home;
