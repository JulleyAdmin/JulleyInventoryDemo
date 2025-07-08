import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { MainLayout } from "@/components/layout/main-layout"
import { Toaster } from "@/components/ui/toaster"
import { FeatureProvider } from "@/lib/features/feature-context"
import { SimpleClickLogger } from "@/components/simple-click-logger"
import { SidebarDebug } from "@/components/sidebar-debug"
import { HydrationFix } from "@/components/hydration-fix"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "JulleyOnline - Inventory Management",
  description: "Real-time inventory management dashboard for warehouse managers",
  icons: {
    icon: "/images/julley-logo.png",
    shortcut: "/images/julley-logo.png",
    apple: "/images/julley-logo.png",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head></head>
      <body className={inter.className}>
        <ThemeProvider defaultTheme="julley-brand">
          <FeatureProvider>
            <HydrationFix />
            <MainLayout>{children}</MainLayout>
            <Toaster />
            <SimpleClickLogger />
            <SidebarDebug />
          </FeatureProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
