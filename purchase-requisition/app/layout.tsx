import type React from "react"
import "./globals.css"
import { ThemeProvider } from "./purchase-requisition/create/theme-provider"
import { NavigationProvider } from "@/components/navigation-context"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <NavigationProvider>{children}</NavigationProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

export const metadata = {
      generator: 'v0.dev'
    };
