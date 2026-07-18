import { SmoothScrollProvider } from "@/components/motion/smooth-scroll-provider";
import { Footer } from "@/components/shared/footer";
import { Nav } from "@/components/shared/nav";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.com"), // Replace after deployment

  title: {
    default: "Karthik G Sharma | Software Engineer",
    template: "%s | Karthik G Sharma",
  },

  description:
    "Software Engineer specializing in scalable web applications, AI-powered products, and modern backend systems. Explore my projects, experience, and technical expertise.",

  keywords: [
    "Karthik G Sharma",
    "Software Engineer",
    "Full Stack Developer",
    "Backend Developer",
    "AI Engineer",
    "React",
    "Next.js",
    "FastAPI",
    "Node.js",
    "Python",
    "Java",
    "TypeScript",
    "Portfolio",
  ],

  authors: [
    {
      name: "Karthik G Sharma",
    },
  ],

  creator: "Karthik G Sharma",

  openGraph: {
    title: "Karthik G Sharma | Software Engineer",
    description:
      "Software Engineer building scalable web applications, AI-powered products, and modern backend systems.",
    url: "https://your-domain.com",
    siteName: "Karthik G Sharma",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Karthik G Sharma | Software Engineer",
    description:
      "Software Engineer building scalable web applications, AI-powered products, and modern backend systems.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg selection:bg-signal/20 selection:text-fg">
        <SmoothScrollProvider>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}