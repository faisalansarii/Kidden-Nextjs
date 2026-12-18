
"use client";

import { useEffect } from "react";

export default function ScrollAnimations() {
    useEffect(() => {
        const elements = document.querySelectorAll("[data-reveal]");
        
        // Find keyframes from globals.css
        function getKeyframes(name) {
            for (const sheet of document.styleSheets) {
                try {
                    for (const rule of sheet.cssRules) {
                        if (rule.type === CSSRule.KEYFRAMES_RULE && rule.name === name) {
                            return Array.from(rule.cssRules).map((frame) => {

                                const styles = {};

                                for (let i = 0; i < frame.style.length; i++) {
                                    const prop = frame.style[i];
                                    const key = prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
                                    styles[key] = frame.style.getPropertyValue(prop);
                                }

                                const offset = frame.keyText === "from" ? 0 :
                                               frame.keyText === "to" ? 1 :
                                               parseFloat(frame.keyText) / 100;

                                return { ...styles, visibility: "visible", offset };
                            });
                        }
                    }
                } catch {}
            }
        }


        const observer = new IntersectionObserver((entries) => {
            console.log(entries);
            entries.forEach((entry) => {
                const el = entry.target;
                const threshold = Number(el.dataset.threshold || 0.5);

                if (!entry.isIntersecting || entry.intersectionRatio < threshold) return;

                const duration = el.dataset.duration || "1.5s";
                const delay = el.dataset.delay || "0s";

                el.animate(getKeyframes(el.dataset.reveal), {
                    duration: duration.endsWith("ms") ? parseFloat(duration) : parseFloat(duration) * 1000,
                    delay: delay.endsWith("ms") ? parseFloat(delay) : parseFloat(delay) * 1000,
                    easing: "ease-out",
                    fill: "both",
                });

                observer.unobserve(el);
            });
        }, {
            threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]
        });

        elements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return null;
}
