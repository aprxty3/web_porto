import { useEffect, useState } from "react";
import { CHAPTERS, activeChapterIndex } from "@/lib/chapters";

type MountedChapter = {
  index: number;
  top: number;
};

function readMountedChapters(): MountedChapter[] {
  const result: MountedChapter[] = [];

  for (let i = 0; i < CHAPTERS.length; i += 1) {
    const chapter = CHAPTERS[i]!;
    const el = document.getElementById(chapter.id);
    if (!el) continue;

    const rect = el.getBoundingClientRect();
    result.push({
      index: i,
      top: rect.top + window.scrollY,
    });
  }

  return result;
}

export function useActiveChapter(): number {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let mounted = readMountedChapters();
    let frameId = 0;

    const compute = () => {
      frameId = 0;
      if (mounted.length === 0) {
        mounted = readMountedChapters();
      }
      if (mounted.length === 0) {
        setActiveIndex(0);
        return;
      }

      const tops = mounted.map((entry) => entry.top);
      const localIndex = activeChapterIndex(
        tops,
        window.scrollY,
        window.innerHeight,
      );
      const resolved = mounted[localIndex]?.index ?? 0;
      setActiveIndex(resolved);
    };

    const scheduleCompute = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(compute);
      }
    };

    const measureAndCompute = () => {
      mounted = readMountedChapters();
      scheduleCompute();
    };

    measureAndCompute();

    window.addEventListener("scroll", scheduleCompute, { passive: true });
    window.addEventListener("resize", measureAndCompute, { passive: true });

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(measureAndCompute);
      observer.observe(document.body);
    }

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", scheduleCompute);
      window.removeEventListener("resize", measureAndCompute);
      observer?.disconnect();
    };
  }, []);

  return activeIndex;
}
