import type { Metadata } from "next";
import "./globals.css";
import "./auth.css";
import "./studio.css";
import "./design.css";
import "./sales.css";
export const metadata: Metadata = {title:"ClassPilot AI — Plan. Create. Teach. Grow.",description:"Create, promote, manage and deliver professional masterclasses with AI."};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body>{children}</body></html>;}