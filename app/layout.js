import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  icons: { icon: [{ url: "/favicon.ico?v=dr2", sizes: "any" }, { url: "/icon.png?v=dr2", type: "image/png", sizes: "64x64" }], shortcut: "/favicon.ico?v=dr2", apple: "/apple-icon.png?v=dr2" },
  metadataBase: new URL("https://my-portfolio-psi-smoky.vercel.app"),
  title: "Daniel Camilo Rubiano Rojas | Full-Stack & AI Engineer",
  description:
    "Full-Stack & AI Engineer building web applications, conversational agents, and AWS services with TypeScript, React, Node.js, and Python. Based in Colombia and open to remote projects and engineering roles.",
  keywords: [
    "Daniel Rubiano",
    "Full Stack Developer",
    "JavaScript Developer",
    "Node.js",
    "NestJS",
    "React",
    "Next.js",
    "AWS",
    "Cloud Developer",
    "Web Developer",
    "Mobile App Developer",
    "Software Engineer",
  ],
  authors: [{ name: "Daniel Camilo Rubiano Rojas" }],
  openGraph: {
    title: "Daniel Camilo Rubiano Rojas | Full-Stack & AI Engineer",
    description:
      "Explore Daniel Rubiano’s work in full-stack development, AI agents, and AWS. Professional experience, selected projects, and contact information.",
    url: "https://my-portfolio-psi-smoky.vercel.app/",
    siteName: "Daniel Rubiano Portfolio",
    images: [
      {
        url: "/images/dc-logo.png",
        width: 1200,
        height: 630,
        alt: "Daniel Rubiano Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7865295241961522"
          crossOrigin="anonymous"></script>
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
