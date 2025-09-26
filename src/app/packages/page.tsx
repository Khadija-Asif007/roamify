"use client";
import Image from "next/image";
import React from "react";

const Packages: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-emerald-600 mb-6">Popular Packages</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Package 1 */}
        <article className="bg-white rounded-lg shadow overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/2 h-48 md:h-auto relative">
            <Image src="/package1.jpg" alt="Mountain Escape" fill className="object-cover"/>
          </div>
          <div className="p-6 md:w-1/2">
            <h3 className="text-2xl font-semibold mb-2">Mountain Escape — 5 Days</h3>
            <p className="text-slate-700 mb-4">
              Breathe fresh air, trek scenic trails, and stay in cozy mountain lodges. Ideal for adventure lovers.
            </p>
            <div className="flex items-center justify-between">
              <div>
                <span className="block text-sm text-slate-500">Starting from</span>
                <span className="text-xl font-bold text-emerald-600">USD 399</span>
              </div>
              <a href="#" className="bg-emerald-500 text-white px-4 py-2 rounded-md hover:bg-emerald-600 transition">Book Now</a>
            </div>
          </div>
        </article>

        {/* Package 2 */}
        <article className="bg-white rounded-lg shadow overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/2 h-48 md:h-auto relative">
            <Image src="/package2.jpg" alt="Beach Retreat" fill className="object-cover"/>
          </div>
          <div className="p-6 md:w-1/2">
            <h3 className="text-2xl font-semibold mb-2">Beach Retreat — 7 Days</h3>
            <p className="text-slate-700 mb-4">
              Relax on sun-soaked beaches, enjoy water sports, and discover coastal villages.
            </p>
            <div className="flex items-center justify-between">
              <div>
                <span className="block text-sm text-slate-500">Starting from</span>
                <span className="text-xl font-bold text-emerald-600">USD 549</span>
              </div>
              <a href="#" className="bg-emerald-500 text-white px-4 py-2 rounded-md hover:bg-emerald-600 transition">Book Now</a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Packages;
