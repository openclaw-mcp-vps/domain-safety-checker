import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Domain Safety Checker — Catch Registrar Domain Theft",
  description: "Test if domain registrars steal your searches. Generate fake domains, search them across registrars, and monitor WHOIS data to detect front-running."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d358404f-decb-4859-b680-a85eae89c162"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
