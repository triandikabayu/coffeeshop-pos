// components/Navbar.tsx
"use client";
import React from 'react';
import { Button } from "@/components/ui/button";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet";
import { Coffee, Menu } from 'lucide-react';

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto px-4 md:px-8 flex h-16 items-center justify-between">

                {/* Logo */}
                <div className="flex items-center gap-2">
                    <Coffee className="h-6 w-6 text-amber-700" />
                    <span className="text-xl font-bold tracking-tight text-slate-900">Kopi tongkrongan.</span>
                </div>

                {/* Desktop Navbar */}
                <div className="hidden md:flex flex-1 justify-center">
                    <NavigationMenu>
                        <NavigationMenuList>
                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="text-lg"> Menu Kami
                                    <NavigationMenuContent>
                                        <ul className="grid gap-2 p-6 md:w-[400px] lg:w-screen lg:grid-cols-2">
                                            <li className="row-span-3">
                                                <NavigationMenuLink asChild>
                                                    <a className="flex h-full w-full select-none flex-col justify-end rounded-md bg-linear-to-b from-amber-50 to-amber-100 p-6 no-underline outline-none focus:shadow-md" href="/">
                                                        <Coffee className="h-6 w-6 text-amber-700 mb-4" />
                                                        <div className="mb-2 mt-4 text-lg font-medium text-slate-900">Biji Kopi Pilihan</div>
                                                        <p className="text-sm leading-tight text-slate-600">Eksplorasi rasa dari berbagai daerah di Indonesia.</p>
                                                    </a>
                                                </NavigationMenuLink>
                                            </li>
                                            <li>
                                                <a href="/espresso" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-slate-100 hover:text-slate-900 focus:bg-slate-100">
                                                    <div className="text-sm font-medium leading-none">Espresso Based</div>
                                                    <p className="line-clamp-2 text-sm leading-snug text-slate-500">Latte, Cappuccino, Macchiato</p>
                                                </a>
                                            </li>
                                            <li>
                                                <a href="/manual-brew" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-slate-100 hover:text-slate-900 focus:bg-slate-100">
                                                    <div className="text-sm font-medium leading-none">Manual Brew</div>
                                                    <p className="line-clamp-2 text-sm leading-snug text-slate-500">V60, Aeropress, French Press</p>
                                                </a>
                                            </li>
                                            <li>
                                                <a href="/non-coffee" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-slate-100 hover:text-slate-900 focus:bg-slate-100">
                                                    <div className="text-sm font-medium leading-none">Non Coffee</div>
                                                    <p className="line-clamp-2 text-sm leading-snug text-slate-500">Latte, Cappuccino, Macchiato</p>
                                                </a>
                                            </li>
                                        </ul>
                                    </NavigationMenuContent>
                                </NavigationMenuTrigger>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>



                {/* Desktop Navigation
                <div className="hidden md:flex flex-1 justify-center">
                    <NavigationMenu>
                        <NavigationMenuList>
                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="text-sm font-medium">Menu Kami</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[600px] lg:grid-cols-[.75fr_1fr]">
                                        <li className="row-span-3">
                                            <NavigationMenuLink asChild>
                                                <a className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-amber-50 to-amber-100 p-6 no-underline outline-none focus:shadow-md" href="/">
                                                    <Coffee className="h-6 w-6 text-amber-700 mb-4" />
                                                    <div className="mb-2 mt-4 text-lg font-medium text-slate-900">Biji Kopi Pilihan</div>
                                                    <p className="text-sm leading-tight text-slate-600">Eksplorasi rasa dari berbagai daerah di Indonesia.</p>
                                                </a>
                                            </NavigationMenuLink>
                                        </li>
                                        <li>
                                            <a href="/espresso" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-slate-100 hover:text-slate-900 focus:bg-slate-100">
                                                <div className="text-sm font-medium leading-none">Espresso Based</div>
                                                <p className="line-clamp-2 text-sm leading-snug text-slate-500">Latte, Cappuccino, Macchiato</p>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="/manual-brew" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-slate-100 hover:text-slate-900 focus:bg-slate-100">
                                                <div className="text-sm font-medium leading-none">Manual Brew</div>
                                                <p className="line-clamp-2 text-sm leading-snug text-slate-500">V60, Aeropress, French Press</p>
                                            </a>
                                        </li>
                                    </ul>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                            <NavigationMenuItem>
                                <a href="/lokasi" className={navigationMenuTriggerStyle()}>Lokasi Cabang</a>
                            </NavigationMenuItem>
                            <NavigationMenuItem>
                                <a href="/cerita" className={navigationMenuTriggerStyle()}>Cerita Kami</a>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                </div> */}



                {/* Desktop Right Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <a href="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900">Masuk</a>
                    <Button className="bg-amber-700 hover:bg-amber-800 text-white rounded-full px-6">Pesan Sekarang</Button>
                </div>

                {/* Mobile Navigation (Sheet) */}
                <div className="md:hidden flex items-center">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-slate-600">
                                <Menu className="h-6 w-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="top" className="w-full h-full flex-col bg-white border-none">
                            <div className="flex flex-col gap-6 mt-8 items-center">
                                <a href="/menu" className="text-lg font-medium text-slate-900 hover:text-amber-700 transition-colors">Menu Kopi</a>
                                <a href="/lokasi" className="text-lg font-medium text-slate-900 hover:text-amber-700">Lokasi Cabang</a>
                                <a href="/cerita" className="text-lg font-medium text-slate-900 hover:text-amber-700">Cerita Kami</a>
                                <hr className="my-4" />
                                <a href="/login" className="text-lg font-medium text-slate-600">Masuk</a>
                                <Button className="bg-amber-700 hover:bg-amber-800 text-white w-200px">Pesan Sekarang</Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}