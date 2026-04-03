import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
// import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Bagian Konten Utama */}
      <main className="flex-1 bg-white">
        <section className="bg-white py-24 px-4">
          <Hero />
        </section>
      </main>
    </div>
  );
}
