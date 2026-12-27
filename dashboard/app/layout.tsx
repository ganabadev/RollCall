import type { Metadata } from "next";
import { Poppins, Geist_Mono } from "next/font/google";
import "./globals.css";
import Provider from "./provider";
import ToastProvider from "./toastProvider";
import AppContextProvider from "@/store/app-context-provider";
import { ThemeProvider } from "@/components/theme-provider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RollCall | Attendance Management",
  description: "Track and manage attendance for institutions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans bg-background text-foreground">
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
