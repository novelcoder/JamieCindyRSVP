import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") || "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https");
  const imageUrl = new URL("/og.jpg", `${protocol}://${host}`).toString();

  return {
    title: "Jamie & Cindy | Wedding Reception RSVP",
    description: "RSVP for Jamie and Cindy’s wedding reception on October 23 at 6:00 PM.",
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    openGraph: {
      title: "Jamie & Cindy | Wedding Reception",
      description: "October 23 at 6:00 PM — kindly RSVP.",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: "Jamie and Cindy wedding reception RSVP" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Jamie & Cindy | Wedding Reception",
      description: "October 23 at 6:00 PM — kindly RSVP.",
      images: [imageUrl],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
