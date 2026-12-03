import type { Metadata } from "next";
import { AppRouterCacheProvider } from
  "@mui/material-nextjs/v16-appRouter";
import "./globals.css";
import ThemeProvider from "@/components/providers/ThemeProvider";
import { ClerkProvider } from "@clerk/nextjs";



export const metadata: Metadata = {
title: "Allergo : An Intelligent Allergy Tracker",
description: "Understand and manage your allergies.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider>
      <html lang="en" >
        <body>
          <AppRouterCacheProvider>
            <ThemeProvider>
              {children}
            </ThemeProvider>
          </AppRouterCacheProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
