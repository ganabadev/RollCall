import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import Provider from "./provider";
import ToastProvider from "./toastProvider";
import AppContextProvider from "@/store/app-context-provider";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Attendance Management System",
  description: "Track and manage attendance for institutions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground font-sans">
        <ThemeProvider>
          <Provider>
            <AppContextProvider>
              <ToastProvider>{children}</ToastProvider>
            </AppContextProvider>
          </Provider>
        </ThemeProvider>
      </body>
    </html>
  );
}
