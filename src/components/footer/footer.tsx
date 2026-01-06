import { Utensils, MapPin, Phone, Instagram } from "lucide-react";
import Link from "next/link";

const Footer = () => (
    <footer className="bg-card border-t border-border mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                {/* Brand Column */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <div className="mb-4 flex items-center gap-2 text-primary">
                        <Utensils className="h-6 w-6" />
                        <span className="font-serif text-xl font-bold text-foreground">
                            Arimau
                        </span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                        Preserving the authentic taste of Malaysian heritage cuisine.
                        A project for "Thinking and Communication Skills" course.
                    </p>
                    <div className="flex gap-4">
                        <Link
                            href="https://www.instagram.com/arimaunasilemakberlauk/"
                            target="_blank"
                            className="bg-primary/10 p-2 rounded-full text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                            aria-label="Instagram"
                        >
                            <Instagram className="h-5 w-5" />
                        </Link>
                    </div>
                </div>

                {/* Contact Column */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <h4 className="font-bold text-lg mb-4 text-foreground">Contact Us</h4>
                    <div className="space-y-4 text-sm text-muted-foreground">
                        <div className="flex flex-col items-center md:items-start gap-1">
                            <div className="flex items-center gap-2 text-primary font-medium">
                                <MapPin className="h-4 w-4" /> Address
                            </div>
                            <p>
                                27-1, Jalan PJU 5/13, Dataran Sunway,<br />
                                Kota Damansara, 47810 Petaling Jaya,<br />
                                Selangor
                            </p>
                        </div>
                        <div className="flex flex-col items-center md:items-start gap-1">
                            <div className="flex items-center gap-2 text-primary font-medium">
                                <Phone className="h-4 w-4" /> Phone
                            </div>
                            <p>
                                <a href="tel:+60183886065" className="hover:text-primary transition-colors">
                                    018-388 6065
                                </a>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Map Column */}
                <div className="flex flex-col items-center md:items-end w-full">
                    <div className="w-full h-48 rounded-xl overflow-hidden border border-border shadow-sm">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4284.642330084142!2d101.59234!3d3.1516789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc4fd94c212e1d%3A0xb7ff9c5e90473a5d!2sNasi%20Lemak%20Arimau%20%E2%80%A2%20Kota%20Damansara!5e1!3m2!1sen!2smy!4v1767681979151!5m2!1sen!2smy"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                    <a
                        href="https://maps.app.goo.gl/buKbKM7mzUFBUpBn8"
                        target="_blank"
                        className="text-xs text-primary mt-2 hover:underline flex items-center gap-1"
                    >
                        View on Google Maps <MapPin className="w-3 h-3" />
                    </a>
                </div>
            </div>

            <div className="border-t border-border pt-8 mt-8 text-center text-xs text-muted-foreground/50">
                &copy; 2025 Student Project Showcase. All rights reserved.
            </div>
        </div>
    </footer>
);

export default Footer;