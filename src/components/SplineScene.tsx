import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
});

type NavigatorWithConnection = Navigator & {
  connection?: { saveData?: boolean };
};

function canRunScene() {
  const nav = navigator as NavigatorWithConnection;
  return (
    window.matchMedia("(min-width: 1024px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !nav.connection?.saveData
  );
}

function onIdle(callback: () => void) {
  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(callback, { timeout: 3000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(callback, 1500);
  return () => clearTimeout(id);
}

// The 3D runtime is several hundred kB of JS plus WASM, so it only starts
// after the page is idle and the container is on screen.
export default function SplineScene({ scene, poster }: { scene: string; poster: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canRunScene()) return;

    let cancelIdle: (() => void) | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      cancelIdle = onIdle(() => setEnabled(true));
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelIdle?.();
    };
  }, []);

  return (
    <div ref={ref} className="relative h-full w-full">
      <Image
        src={poster}
        alt="3D scene preview"
        fill
        priority
        sizes="(min-width: 1280px) 690px, 100vw"
        className={cn(
          "object-cover transition-opacity duration-700",
          loaded && "opacity-0",
        )}
      />
      {enabled && (
        <Spline
          scene={scene}
          onLoad={() => setLoaded(true)}
          className={cn(
            "absolute inset-0 transition-opacity duration-700",
            loaded ? "opacity-100" : "opacity-0",
          )}
        />
      )}
    </div>
  );
}
