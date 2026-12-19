"use client";

import { useEffect, useRef } from "react";

const FORM_ID = "subsplash-giving-form-VVB977";

export default function SubsplashGivingForm() {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;

        if (!container || container.dataset.loaded === "true") {
            return;
        }

        container.dataset.loaded = "true";

        // Subsplash uses this script element as the form target.
        const target = document.createElement("script");
        target.id = FORM_ID;
        target.type = "text/javascript";

        const embedScript = document.createElement("script");
        embedScript.src =
            "https://dashboard.static.subsplash.com/production/web-client/external/embed-1.1.0.js";
        embedScript.async = true;

        embedScript.onload = () => {
            if (typeof window.subsplashEmbed === "function") {
                window.subsplashEmbed(
                    "u/-VVB977/give?embed=true",
                    "https://subsplash.com",
                    FORM_ID
                );
            }
        };

        container.appendChild(embedScript);
        container.appendChild(target);

        return () => {
            container.removeAttribute("data-loaded");
            container.replaceChildren();
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="min-h-[700px] w-full"
            aria-label="Formulario para dar a Bethel"
        />
    );
}