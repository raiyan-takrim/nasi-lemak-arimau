'use client';

import { Utensils } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ModeToggle } from "../ui/theme-toggler";

import navItems from "@/data/nav-items";

const Nav = () => {
    const pathname = usePathname();

    return (
        <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border transition-colors duration-300" role="navigation" aria-label="Main navigation">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center space-x-2">
                        <Link href="/" className="flex items-center gap-2" aria-label="Arimau Nasi Lemak Berlauk Home">
                            <div className="relative h-10 w-10 overflow-hidden">
                                <Image
                                    src="/logo.JPG"
                                    alt="Arimau Nasi Lemak Berlauk Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="invisible md:visible font-serif font-bold text-xl tracking-tight text-foreground">
                                Arimau Nasi Lemak Berlauk
                            </span>
                        </Link>
                    </div>
                    <div className="flex items-center space-x-4 md:space-x-6 text-sm md:text-base">
                        {navItems.map((item) => {

                            const linkHref = pathname === "/" ? item.href : `/${item.href}`;

                            return (
                                <Link
                                    key={item.name}
                                    href={linkHref}
                                    className="text-foreground hover:text-primary transition-colors font-medium whitespace-nowrap shrink-0"
                                    aria-current={pathname === linkHref ? 'page' : undefined}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                        <ModeToggle />
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Nav;