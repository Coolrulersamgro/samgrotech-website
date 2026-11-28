
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://samgrotech-website.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Samuel Growther | Founder of SamgroTech Solutions",
    template: "%s | samgroTech Solutions",
  },
  description:
    "Official website of SamgroTech Solutions, founded by Samuel Growther in Kenya. Explore his biography and discover web development, software, IT support, networking and business technology solutions.",
  applicationName: "samgroTech Solutions",
  keywords: [
    "samgroTech Solutions",
    "Samuel Growther",
    "Founder of samgroTech Solutions",
    "Web Development Kenya",
    "Software Development Kenya",
    "IT Support Kenya",
    "Cybersecurity Services",
    "Networking Solutions",
    "Business Technology Solutions",
    "Website Design Kenya",
  ],
  authors: [
    { name: "Samuel Growther", url: "https://samgrotech-website.vercel.app/samuel-growther" },
    { name: "samgroTech Solutions", url: siteUrl },
  ],
  creator: "Samuel Growther",
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "/",
    siteName: "samgroTech Solutions",
    title: "Samuel Growther | Founder of SamgroTech Solutions",
    description:
      "Meet Samuel Growther, founder of SamgroTech Solutions, and explore practical digital and business technology services from Kenya.",
    images: [
      {
        url: "/images/samgrotech-logo.png",
        width: 1200,
        height: 630,
        alt: "samgroTech Solutions logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Samuel Growther | SamgroTech Solutions",
    description:
      "Modern digital experiences, practical software, and reliable technology solutions.",
    images: ["/images/samgrotech-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <meta
          name="google-site-verification"
          content="bBc2eBHfAbB3iSFr5WwIGSA5X41Qlx__p09DMeAWpTo"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
