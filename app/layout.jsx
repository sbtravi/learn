import ServiceWorkerRegister from "../components/ServiceWorkerRegister";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});
export const metadata = {
  title: {
    default: "Northstar",
    template: "%s | Northstar"
  },
  description: "A practical workspace for people, careers and community."
};
export default function RootLayout({
  children
}) {
  return <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>;
}