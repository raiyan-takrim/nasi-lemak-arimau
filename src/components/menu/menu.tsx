'use client';
import menuData from "@/data/menu-items";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const MenuSection = () => {
    return (
        <section
            id="menu"
            className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
            <div className="text-center mb-16">
                <span className="text-primary font-semibold tracking-wider uppercase text-sm">
                    {menuData.restaurantType}
                </span>
                <h2 className="text-4xl font-bold font-serif text-foreground mt-2">
                    Our Menu
                </h2>
            </div>

            <div className="space-y-20">
                {menuData.menu.map((category) => (
                    <div key={category.category}>
                        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/50 pb-4">
                            <div>
                                <h3 className="text-3xl font-bold text-foreground font-serif">
                                    {category.category}
                                </h3>
                                {category.notes && (
                                    <p className="text-muted-foreground text-sm mt-1 italic">
                                        {category.notes}
                                    </p>
                                )}
                            </div>
                            {category.availability && (
                                <span className="text-xs uppercase font-bold tracking-widest text-primary border border-primary/20 bg-primary/5 px-3 py-1 rounded-full">
                                    {category.availability}
                                </span>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {category.items.map((item) => (
                                <Link
                                    key={item.name}
                                    href={`/menu-item/${item.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '')}`}
                                    className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 flex flex-col h-full"
                                >
                                    <div className="relative block">
                                        <div className="relative h-48 overflow-hidden bg-muted">
                                            <Image
                                                src={item.picture}
                                                alt={item.name}
                                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                                fill
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>

                                            <div className="absolute top-3 right-3 flex flex-wrap gap-1 justify-end">
                                                {item.tags.slice(0, 2).map(tag => (
                                                    <span key={tag} className="bg-background/90 backdrop-blur-sm text-foreground text-[10px] uppercase font-bold px-2 py-1 rounded shadow-sm">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="p-5 flex-1 flex flex-col">
                                            <div className="flex justify-between items-start gap-2 mb-2">
                                                <h3 className="font-bold text-lg text-foreground line-clamp-2 leading-tight">
                                                    {item.name}
                                                </h3>
                                            </div>

                                            <p className="text-muted-foreground text-xs mb-4 line-clamp-3">
                                                {item.description}
                                            </p>

                                            <div className="mt-auto pt-4 border-t border-border/50 flex justify-between items-center bg-card">
                                                <div className="flex flex-col">
                                                    <span className="text-lg font-bold text-primary">
                                                        {menuData.currency} {typeof item.price === 'number' ? item.price.toFixed(2) : item.price}
                                                    </span>
                                                    {item.unit && (
                                                        <span className="text-[10px] text-muted-foreground lowercase">
                                                            {item.unit}
                                                        </span>
                                                    )}
                                                </div>
                                                <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors flex items-center gap-1">
                                                    View <ChevronRight className="w-4 h-4" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
};
export default MenuSection;