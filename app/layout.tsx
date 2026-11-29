import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Analytics Dashboard",
  description: "Analytics dashboard with revenue, user and device-usage charts.",
  // Next 13 API: viewport lives on metadata (the `Viewport` type export
  // only exists from Next 14, so it is not imported here).
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
