import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Student Life AI | Study Smarter. Stress Less.',
  description: 'Unlock academic potential with Student Life AI. Your personal AI-powered study assistant, organizer, and productivity booster for students.',
  keywords: ["student AI, study app, assignment organizer, exam prep, productivity tool, AI tutor, quiz generator, South Africa education"],
  openGraph: {
    "title": "Student Life AI | Study Smarter. Stress Less.",
    "description": "Unlock academic potential with Student Life AI. Your personal AI-powered study assistant, organizer, and productivity booster for students.",
    "url": "https://studentlife.ai",
    "siteName": "Student Life AI",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/student-holding-textbooks-texting-mates-phone-close-up-studio-background_482257-97642.jpg",
        "alt": "AI-powered student dashboard"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Student Life AI | Study Smarter. Stress Less.",
    "description": "Unlock academic potential with Student Life AI. Your personal AI-powered study assistant, organizer, and productivity booster for students.",
    "images": [
      "http://img.b2bpic.net/free-photo/student-holding-textbooks-texting-mates-phone-close-up-studio-background_482257-97642.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",  subsets: ["latin"]
});
const inter = Inter({
  variable: "--font-inter",  subsets: ["latin"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${dmSans.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
