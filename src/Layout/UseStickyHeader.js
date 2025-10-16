import { useEffect, useRef } from "react";

export default function useStickyHeader(headerRef) {
    const scrollRef = useRef({ prevScrollTop: window.scrollY });

    useEffect(() => {
        const handleScroll = () => {
            const curScrollTop = window.scrollY;
            if (headerRef.current) {
                // Hide blue bar on scroll down, show on top
                if (curScrollTop > 60) {
                    headerRef.current.style.transform = "translateY(-60px)";
                } else {
                    headerRef.current.style.transform = "translateY(0px)";
                }
            }
            scrollRef.current.prevScrollTop = curScrollTop;
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [headerRef]);
}
