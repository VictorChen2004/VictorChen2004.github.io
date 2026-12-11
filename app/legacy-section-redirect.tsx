"use client";

import { useEffect } from "react";

const legacyRoutes: Record<string, string> = {
  "#research": "/research/",
  "#experience": "/experience/",
  "#materials": "/materials/",
};

export default function LegacySectionRedirect() {
  useEffect(() => {
    const redirect = () => {
      const destination = legacyRoutes[window.location.hash];
      if (destination) window.location.replace(destination);
    };
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, []);

  return null;
}
