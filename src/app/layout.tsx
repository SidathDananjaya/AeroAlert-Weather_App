import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AeroAlert · Weather, beautifully forecast",
  description:
    "Live conditions, hourly outlook and a 5-day forecast for any city in the world.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Matches the default dark (night) theme in the mobile browser's address bar.
  themeColor: "#070B14",
};

// Dark (night) mode is the default and is part of the HTML itself. Before the page paints,
// this switches to light only for visitors who chose light mode earlier.
//
// It also removes the "hosted on Netlify" comment and line break that Netlify adds to <head>
// on production *.netlify.app pages. React doesn't expect that extra text, so without this it
// throws hydration error #418. React renders no comments or text in <head>, so nothing of ours is lost.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch(e){}try{for(var n=document.head.firstChild;n;){var x=n.nextSibling;if(n.nodeType===8||(n.nodeType===3&&!n.nodeValue.trim()))n.remove();n=x}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      {/* Browser extensions (e.g. Grammarly) add attributes to <body>; don't treat that as a mismatch. */}
      <body suppressHydrationWarning>
        <div className="relative isolate flex min-h-dvh flex-col overflow-x-clip">
          {/* Ambient aurora glow behind the glass cards */}
          <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div className="aurora-a absolute -top-48 left-[10%] h-[38rem] w-[38rem] rounded-full bg-sky-300/30 blur-[120px] dark:bg-sky-500/[0.13]" />
            <div className="aurora-b absolute right-[-12rem] top-1/4 h-[34rem] w-[34rem] rounded-full bg-indigo-300/30 blur-[120px] dark:bg-indigo-500/[0.14]" />
            <div className="aurora-c absolute bottom-[-14rem] left-[-10rem] h-[30rem] w-[30rem] rounded-full bg-amber-200/40 blur-[120px] dark:bg-amber-400/[0.06]" />
          </div>
          <Providers>{children}</Providers>
          <Footer />
        </div>
      </body>
    </html>
  );
}
