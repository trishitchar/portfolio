"use client";

import { useState } from "react";
import AnimatedLink from "./AnimatedLink";
import { Menu, X } from "lucide-react";

const LINKS = [
    { href: "/", label: "Home", color: "var(--nav-accent-1)" },
    { href: "/experience", label: "Experience", color: "var(--nav-accent-2)" },
    { href: "/projects", label: "Projects", color: "var(--nav-accent-3)" },
    { href: "/blog", label: "Blog", color: "var(--link)" },
    { href: "/life", label: "Life", color: "var(--nav-accent-5)" },
    { href: "/contact", label: "Contact", color: "var(--nav-accent-4)" },
    { href: "/faq", label: "FAQ", color: "var(--nav-accent-5)" },
];

export default function RightSide({ showLife }: { showLife: boolean }) {
    const links = LINKS.filter(({ href }) => showLife || href !== "/life");
    const [isOpen, setIsOpen] = useState(false);
    const [isPressed, setIsPressed] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    const handleImageClick = () => {
        setIsPressed(true);
        setTimeout(() => setIsPressed(false), 150);
    };

    return (
        <>
            {/* Desktop Navigation - always visible */}
            <nav className="hidden lg:flex lg:flex-col lg:items-end font-mono text-sm uppercase text-foreground font-semibold">
                {links.map(({ href, label, color }) => (
                    <AnimatedLink key={href} href={href} hoverColor={color}>{label}</AnimatedLink>
                ))}
            </nav>

            {/* Mobile: Minimal hamburger that matches site aesthetic */}
            <div className="lg:hidden">
                <button
                    onClick={toggleMenu}
                    className="p-2 text-foreground hover:text-primary transition-colors"
                    aria-label="Toggle menu"
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                </button>

                {/* Mobile dropdown - positioned below the button, right-aligned */}
                {isOpen && (
                    <nav className="absolute right-0 top-full mt-2 py-3 px-4 bg-background border border-border shadow-lg min-w-[140px] flex flex-col items-end gap-2 font-mono text-sm uppercase text-foreground font-semibold whitespace-nowrap">
                        {links.map(({ href, label, color }) => (
                            <AnimatedLink key={href} href={href} hoverColor={color} onClick={closeMenu}>{label}</AnimatedLink>
                        ))}
                    </nav>
                )}
            </div>
            {/* Bottom-right emblem */}
            <div className="fixed bottom-1 right-1 sm:right-1 min-[90rem]:-bottom-6 min-[90rem]:-right-4 z-50 flex flex-col items-end hover:cursor-pointer">
                <img
                    src="/trishit-small.webp"
                    width={480}
                    height={480}
                    loading="lazy"
                    alt="site emblem"
                    className="hidden lg:block mt-2 w-28 h-28 min-[90rem]:w-60 min-[90rem]:h-60 rounded-md shadow-md object-cover transition-transform duration-150"
                    style={{
                        transform: isPressed ? "scaleY(0.92) translateY(12px)" : "scaleY(1) translateY(0)",
                    }}
                    onClick={handleImageClick}
                />
            </div>
        </>
    );
}