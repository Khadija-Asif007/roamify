"use client";
import Image from "next/image";
import React from "react";

const Contact: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 className="text-3xl font-bold text-emerald-600 mb-4">Get in Touch</h2>
        <p className="text-slate-700 mb-6">
          Questions about packages, custom itineraries, or group bookings? Send us a message and we'll reply within 24 hours.
        </p>

        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Your Name" className="p-3 border rounded-md focus:outline-emerald-500" />
          <input type="email" placeholder="Your Email" className="p-3 border rounded-md focus:outline-emerald-500" />
          <input type="text" placeholder="Subject" className="p-3 border rounded-md focus:outline-emerald-500" />
          <textarea placeholder="Message" rows={5} className="p-3 border rounded-md focus:outline-emerald-500"></textarea>
          <button type="submit" className="bg-emerald-500 text-white px-4 py-3 rounded-md hover:bg-emerald-600 transition">Send Message</button>
        </form>
      </div>

      <div>
        <Image src="/contact.jpg" alt="Contact" width={600} height={420} className="rounded-lg shadow-md object-cover" />
      </div>
    </section>
  );
};

export default Contact;
