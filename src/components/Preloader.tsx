import { useEffect, useState, useSyncExternalStore } from "react";
import * as m from "motion/react-m";
import type { Variants } from "motion/react";
import styles from "@/styles/Container.module.css";

const EASE = [0.76, 0, 0.24, 1] as const;

const opacity: Variants = {
  initial: { opacity: 0 },
  enter: { opacity: 0.75, transition: { duration: 1, delay: 0.2 } },
};

const slideUp: Variants = {
  initial: { top: 0 },
  exit: { top: "-100vh", transition: { duration: 0.8, ease: EASE, delay: 0.2 } },
};

const words = ["Hello", "Bonjour", "Ciao", "Olà", "やあ", "Hallå", "Guten tag", "Hallo"];

const subscribeResize = (onChange: () => void) => {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
};
const serverSize = () => 0;

export default function Preloader() {
  const [index, setIndex] = useState(0);
  const width = useSyncExternalStore(subscribeResize, () => window.innerWidth, serverSize);
  const height = useSyncExternalStore(subscribeResize, () => window.innerHeight, serverSize);

  useEffect(() => {
    if (index === words.length - 1) return;
    const timer = setTimeout(() => setIndex(index + 1), index === 0 ? 1000 : 150);
    return () => clearTimeout(timer);
  }, [index]);

  const initialPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height + 300} 0 ${height}  L0 0`;
  const targetPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height} 0 ${height}  L0 0`;

  const curve: Variants = {
    initial: { d: initialPath, transition: { duration: 0.7, ease: EASE } },
    exit: { d: targetPath, transition: { duration: 0.7, ease: EASE, delay: 0.3 } },
  };

  return (
    <m.div variants={slideUp} initial="initial" exit="exit" className={styles.introduction}>
      {width > 0 && (
        <>
          <m.p variants={opacity} initial="initial" animate="enter">
            <span></span>
            {words[index]}
          </m.p>
          <svg>
            <m.path variants={curve} initial="initial" exit="exit"></m.path>
          </svg>
        </>
      )}
    </m.div>
  );
}
