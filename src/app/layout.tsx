import type { Metadata } from "next";
import { TopBar } from "@/components/ui";
import { fontVariables } from "@/theme/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio Bastien",
  description: "Portfolio de Bastien, étudiant en BUT Informatique.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-full flex-col lg:h-dvh lg:overflow-hidden">
        <TopBar />
        {children}
      </body>
    </html>
  );
}
