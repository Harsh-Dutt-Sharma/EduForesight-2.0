import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { JudgeProvider } from "../context/judge-context";
import JudgeToggle from "../components/judge-toggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EduForesight AI | Decision Intelligence Platform for Education",
  description: "Simulating futures. Preventing dropouts. Saving potential. An AI-powered Decision Intelligence Platform helping educational institutions predict why students disengage and which interventions will change outcomes.",
  keywords: ["EduForesight", "Decision Intelligence", "Education AI", "Student Retention", "Dropout Prevention", "Counterfactual Analysis", "Educational Analytics"],
  authors: [{ name: "EduForesight Team" }],
};

export const viewport = {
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      style={{ colorScheme: 'dark' }}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground bg-grid-pattern antialiased">
        <JudgeProvider>
          <div className="relative min-h-screen flex flex-col overflow-x-hidden">
            {/* Ambient Background Glow Mesh */}
            <div className="absolute top-[-10%] left-[-20%] w-[60%] h-[50%] bg-accent/10 rounded-full bg-mesh-glow animate-pulse-slow" />
            <div className="absolute bottom-[-10%] right-[-20%] w-[60%] h-[50%] bg-secondary/5 rounded-full bg-mesh-glow animate-pulse-slow" />
            
            <main className="flex-1 flex flex-col relative z-10">
              {children}
            </main>
            
            <JudgeToggle />
          </div>
        </JudgeProvider>
      </body>
    </html>
  );
}
