"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function HomeEffects() {
  const [total, setTotal] = useState<number | null>(null);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateSize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });

    const controller = new AbortController();
    async function fetchTotal() {
      try {
        const response = await fetch("/api/contents-count", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("TabNews API request failed");

        const { total: count } = (await response.json()) as { total: number };
        if (!Number.isSafeInteger(count)) {
          throw new Error("TabNews total count is missing or invalid");
        }
        setTotal(count);
      } catch (error) {
        if (!controller.signal.aborted) console.error(error);
      }
    }
    void fetchTotal();
    return () => {
      controller.abort();
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  return (
    <>
      <Confetti
        width={windowSize.width}
        height={windowSize.height}
        style={{ position: "fixed", top: 0, left: 0, pointerEvents: "none" }}
        numberOfPieces={220}
        recycle={false}
        aria-hidden="true"
      />
      {total !== null && (
        <p className="content-count" aria-live="polite">
          {`${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews`}
        </p>
      )}
    </>
  );
}
