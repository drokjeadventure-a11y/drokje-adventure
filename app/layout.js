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

export const metadata = {
  title: "Drok-Je Adventure | Outdoor Gear & Himalayan Trekking Nepal",

  description:
  "Drok-Je Adventure provides quality outdoor gear, trekking equipment and Himalayan adventure experiences from Nepal.",

  keywords:[
    "Nepal trekking",
    "Hiking gear Nepal",
    "Outdoor equipment Nepal",
    "Everest Base Camp Trek",
    "Annapurna Trek",
    "Drok-Je Adventure"
  ],

  icons:{
    icon:"/logo.png"
  }
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
