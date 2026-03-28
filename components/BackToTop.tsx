"use client";

import { ChevronUp } from "lucide-react";
import { useState, useEffect } from "react";

export default function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            requestAnimationFrame(() => setVisible(window.scrollY > 300));
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className={`
                fixed bottom-5 right-5 z-50
                w-12 h-12
                bg-gray-800 text-white shadow-lg
                rounded-full
                flex items-center justify-center
                hover:bg-red-700
                transition-opacity duration-300 ease-in-out
                ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}
            `}
        >
            <ChevronUp className="w-6 h-6" />
        </button>
    );
}