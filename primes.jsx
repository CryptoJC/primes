import { useState, useEffect } from "react";

function getPrimes(count) {
  const primes = [];
  let n = 2;
  while (primes.length < count) {
    if (primes.every((p) => n % p !== 0)) primes.push(n);
    n++;
  }
  return primes;
}

const primes = getPrimes(100);

export default function App() {
  const [revealed, setRevealed] = useState([]);

  useEffect(() => {
    primes.forEach((_, i) => {
      setTimeout(() => {
        setRevealed((r) => [...r, i]);
      }, i * 18);
    });
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      fontFamily: "'Courier New', monospace",
      padding: "0",
      overflowX: "hidden",
    }}>
      {/* Header */}
      <div style={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        background: "linear-gradient(180deg, #0a0a0f 70%, transparent)",
        padding: "24px 20px 16px",
        textAlign: "center",
      }}>
        <div style={{
          fontSize: "10px",
          letterSpacing: "6px",
          color: "#00ff88",
          textTransform: "uppercase",
          marginBottom: "4px",
          opacity: 0.7,
        }}>The First</div>
        <div style={{
          fontSize: "42px",
          fontWeight: "900",
          color: "#ffffff",
          letterSpacing: "-2px",
          lineHeight: 1,
        }}>100</div>
        <div style={{
          fontSize: "10px",
          letterSpacing: "6px",
          color: "#00ff88",
          textTransform: "uppercase",
          marginTop: "4px",
          opacity: 0.7,
        }}>Prime Numbers</div>
        <div style={{
          width: "40px",
          height: "2px",
          background: "linear-gradient(90deg, transparent, #00ff88, transparent)",
          margin: "12px auto 0",
        }} />
      </div>

      {/* List */}
      <div style={{ padding: "8px 20px 48px" }}>
        {primes.map((prime, i) => {
          const isVisible = revealed.includes(i);
          const rank = i + 1;
          const isSpecial = [2, 3, 5, 7, 11, 13].includes(prime);

          return (
            <div
              key={prime}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 0",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateX(0)" : "translateX(-20px)",
                transition: "opacity 0.3s ease, transform 0.3s ease",
                gap: "16px",
              }}
            >
              {/* Rank */}
              <div style={{
                fontSize: "10px",
                color: "rgba(255,255,255,0.25)",
                width: "28px",
                textAlign: "right",
                flexShrink: 0,
                letterSpacing: "1px",
              }}>
                {String(rank).padStart(3, "0")}
              </div>

              {/* Bar accent */}
              <div style={{
                width: "3px",
                height: "32px",
                background: isSpecial
                  ? "linear-gradient(180deg, #00ff88, #00cc66)"
                  : "linear-gradient(180deg, rgba(0,255,136,0.3), rgba(0,255,136,0.05))",
                borderRadius: "2px",
                flexShrink: 0,
              }} />

              {/* Prime number */}
              <div style={{
                fontSize: prime > 9999 ? "22px" : prime > 999 ? "26px" : "32px",
                fontWeight: "700",
                color: isSpecial ? "#00ff88" : "#e8e8e8",
                letterSpacing: "-1px",
                flex: 1,
              }}>
                {prime.toLocaleString()}
              </div>

              {/* Digit count */}
              <div style={{
                fontSize: "9px",
                color: "rgba(255,255,255,0.2)",
                letterSpacing: "2px",
                flexShrink: 0,
              }}>
                {String(prime).length}d
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div style={{
        textAlign: "center",
        padding: "16px",
        fontSize: "9px",
        letterSpacing: "3px",
        color: "rgba(255,255,255,0.15)",
        textTransform: "uppercase",
      }}>
        Indivisible · Infinite · Prime
      </div>
    </div>
  );
}
