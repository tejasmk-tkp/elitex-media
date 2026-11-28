import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

const title = "EliteX Media | Branding, Content & Digital Marketing";
const description = "EliteX Media helps businesses build distinctive brands through strategic branding, premium content, digital marketing and advertising.";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website", siteName: "EliteX Media" } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
