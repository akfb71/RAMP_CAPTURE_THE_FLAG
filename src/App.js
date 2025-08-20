import React, { useEffect, useRef, useState } from "react";

const FLAG_URL =
  "https://wgg522pwivhvi5gqsn675gth3q0otdja.lambda-url.us-east-1.on.aws/73696e";

export default function App() {
  const [flag, setFlag] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // typewriter state
  const [visibleCount, setVisibleCount] = useState(0);
  const timerRef = useRef(null);
  const isAnimated = useRef(false);

  // API call
  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const result = await fetch(FLAG_URL, { method: "GET" });
        if (!result.ok) throw new Error(`HTTP ${result.status}`);
        const text = await result.text();
        if (!cancelled) {
          setFlag(text);
          setLoading(false);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e.message || "Request failed");
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // PRINT animation
  useEffect(() => {
    if (!loading && !error && flag && !isAnimated.current) {
      isAnimated.current = true;
      setVisibleCount(0);
      timerRef.current = setInterval(() => {
        setVisibleCount((n) => {
          if (n >= flag.length) {
            clearInterval(timerRef.current);
            return n;
          }
          return n + 1;
        });
      }, 500); // half-second delay
    }
  }, [loading, error, flag]);

  const visibleChars = flag.slice(0, visibleCount).split("");

  return (
    <div>
      {loading && <p>Loading...</p>}
      {!loading && error && <p role="alert">Error: {error}</p>}
      {!loading && !error && (
        <ul>
          {visibleChars.map((ch, i) => (
            <li key={i}>{ch}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Script used in console to get URL from HTML
// Array.from(
//   document.querySelectorAll(
//     'section[data-id^="92"] article[data-class$="45"] div[data-tag*="78"] b.ref[value]'
//   )
// ).map(b => b.getAttribute('value')).join('');
