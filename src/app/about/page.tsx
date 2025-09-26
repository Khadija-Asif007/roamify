"use client";
import Image from "next/image";
import React from "react";

const About: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 className="text-3xl font-bold text-emerald-600 mb-4">About Roamify</h2>
        <p className="text-lg text-slate-700 mb-4">
          Roamify is a modern travel planner focused on creating memorable trips that match your style.
          We believe travel should be simple, meaningful, and joyful.
        </p>
        <p className="text-lg text-slate-700">
          Our small team curates local experiences and supports you from planning to return — so you can focus on exploring.
        </p>
      </div>
      <div>
        <Image src="/about.jpg" alt="Roamify team" width={600} height={420} className="rounded-lg shadow-md object-cover" />
      </div>
    </section>
  );
};

export default About;
