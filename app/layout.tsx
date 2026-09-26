import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "hashflow — Mining operations",
  description: "Monitor your crypto mining operation in real time.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
