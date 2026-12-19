"use client";

import React, { useEffect } from "react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          backgroundColor: "#F8F1E7",
          color: "#24191A",
          fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <main
          role="alert"
          style={{
            width: "100%",
            maxWidth: "560px",
            backgroundColor: "#FFFFFF",
            border: "1px solid rgba(91, 15, 24, 0.16)",
            borderRadius: "24px",
            padding: "40px 32px",
            textAlign: "center",
            boxShadow: "0 10px 35px rgba(91, 15, 24, 0.08)",
          }}
        >
          <p
            style={{
              margin: "0 0 12px 0",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#5B0F18",
            }}
          >
            // NINE TO NINE HUB
          </p>

          <h1
            style={{
              margin: "0 0 16px 0",
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "34px",
              lineHeight: 1.15,
              fontWeight: 600,
              color: "#24191A",
            }}
          >
            Something Went Wrong
          </h1>

          <p
            style={{
              margin: "0 0 28px 0",
              fontSize: "16px",
              lineHeight: 1.6,
              color: "#6F6261",
            }}
          >
            We could not complete your request right now. Please try again or return to the homepage.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              justifyContent: "center",
            }}
          >
            <button
              type="button"
              onClick={() => reset()}
              style={{
                cursor: "pointer",
                padding: "14px 28px",
                borderRadius: "9999px",
                border: "none",
                backgroundColor: "#5B0F18",
                color: "#F8F1E7",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.06em",
              }}
            >
              Try again
            </button>

            <a
              href="/"
              style={{
                display: "inline-block",
                padding: "14px 28px",
                borderRadius: "9999px",
                border: "1px solid rgba(91, 15, 24, 0.3)",
                backgroundColor: "#FCF9F5",
                color: "#5B0F18",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textDecoration: "none",
              }}
            >
              Return to Homepage
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
