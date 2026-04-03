// components/sections/Hero.tsx
import React from 'react';
import { Button } from "@/components/ui/button";
import { Coffee, MoveRight, MapPin } from 'lucide-react';

const heroImage = {
    imageUrl: ""
}


export default function Hero() {
    return (
        <section className="relative bg-white pb-16 pt-8 md:pt-16 lg:pb-24 lg:pt-20 overflow-hidden">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">

                    {/* === Kolom Kiri: Teks & CTA (Hadir Duluan di Mobile) === */}
                    <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:col-span-7 xl:col-span-6 z-10">

                        {/* Headline Utama */}
                        <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl md:text-6xl lg:leading-tight">
                            Nikmati Kehangatan <span className="text-amber-700">Senja</span> dalam Setiap Cangkir
                        </h1>

                        {/* Sub-headline */}
                        <p className="mt-6 max-w-2xl text-lg text-slate-700 md:text-xl leading-relaxed">
                            Diseduh dengan hati oleh barista ahli menggunakan biji kopi pilihan terbaik nusantara. Temukan ketenangan, inspirasi, dan komunitas di Kopi Tongkrongan.
                        </p>

                        {/* Tombol Aksi (CTA) */}
                        <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                            <Button size="lg" className="bg-amber-700 hover:bg-amber-800 text-white rounded-full text-base h-12 px-8 shadow-lg shadow-amber-500/20 group">
                                Pesan Lewat Aplikasi
                                <MoveRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </Button>

                            <Button size="lg" variant="outline" className="rounded-full text-base h-12 px-8 border-slate-300 text-slate-800 hover:bg-slate-100">
                                <MapPin className="mr-2 h-5 w-5 text-amber-700" />
                                Cari Cabang Terdekat
                            </Button>
                        </div>
                    </div>

                    {/* === Kolom Kanan: Visual/Gambar (Di bawah teks saat mobile) === */}
                    <div className="lg:col-span-5 xl:col-span-6 flex justify-center lg:justify-end relative">

                        {/* Bingkai Gambar */}
                        <div className="relative p-2 bg-white border border-slate-100 shadow-2xl rounded-3xl z-10 transform rotate-2">
                            <div className="overflow-hidden rounded-2xl w-full max-w-[400px] sm:max-w-[500px] lg:max-w-none aspect-[4/5] lg:aspect-square bg-slate-100 flex items-center justify-center border border-slate-200">
                                {/* --- TEMPAT GAMBAR ---
                  Ganti div ini dengan tag img atau Next Image Anda.
                  Contoh: <img src="/hero-coffee.jpg" alt="Suasana Cafe" className="w-full h-full object-cover" />
                */}
                                <Coffee className="h-20 w-20 text-slate-300" />
                                <span className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-slate-600 border border-white/50">
                                    foto ganti disini
                                </span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}