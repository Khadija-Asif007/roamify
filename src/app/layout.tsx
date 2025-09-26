import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Roamify | Modern Travel Planner",
  description: "Plan your next adventure with Roamify — curated trips and easy booking.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {/* NAV */}
        <header className="bg-white shadow sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className=" w-10 h-10 bg-emerald-500 rounded flex items-center justify-center text-white font-bold">R</span>
              <span className="text-xl font-semibold text-emerald-600">Roamify</span>
            </div>

            <ul className="flex gap-6 text-slate-700 font-medium">
              <li><a href="/" className="hover:text-emerald-600">Home</a></li>
              <li><a href="/packages" className="hover:text-emerald-600">Packages</a></li>
              <li><a href="/about" className="hover:text-emerald-600">About</a></li>
              <li><a href="/contact" className="hover:text-emerald-600">Contact</a></li>
            </ul>
          </nav>
        </header>

        <main className="flex-grow">{children}</main>

        {/* FOOTER */}
        <footer className="bg-slate-800 text-slate-200 text-center p-6 mt-8">
          <div className="max-w-6xl mx-auto">
            <p className="mb-2">© {new Date().getFullYear()} Roamify. All rights reserved.</p>
            <p className="text-sm text-slate-400">Built with ❤️ using Next.js 15 & Tailwind CSS 4</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
