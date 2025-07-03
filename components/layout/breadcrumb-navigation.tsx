"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight, Home } from "lucide-react"

export function BreadcrumbNavigation({ sidebarCollapsed }: { sidebarCollapsed: boolean }) {
  const pathname = usePathname()

  if (pathname === "/") return null

  // Generate breadcrumbs from pathname
  const generateBreadcrumbs = () => {
    if (!pathname) return []

    const segments = pathname.split("/").filter(Boolean)

    // Map segments to more readable names
    const segmentMap: Record<string, string> = {
      inventory: "Inventory Management",
      "overall-stock": "Overall Stock",
      categories: "Categories",
    }

    // For inventory paths, always show the full hierarchy
    if (segments[0] === "inventory") {
      const result = [
        { href: "/inventory", label: "Inventory Management" },
        { href: "/inventory", label: "Stock" },
      ]

      // Add the current page if it's not the dashboard
      if (segments.length > 1) {
        const href = `/${segments.join("/")}`
        const label =
          segmentMap[segments[segments.length - 1]] ||
          segments[segments.length - 1].charAt(0).toUpperCase() +
            segments[segments.length - 1].slice(1).replace(/-/g, " ")
        result.push({ href, label })
      } else {
        // If it's just /inventory, add Dashboard as the current page
        result.push({ href: "/inventory", label: "Dashboard" })
      }

      return result
    }

    // For other paths, use the standard breadcrumb generation
    return segments.map((segment, index) => {
      const href = `/${segments.slice(0, index + 1).join("/")}`
      const label = segmentMap[segment] || segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " ")
      return { href, label }
    })
  }

  const breadcrumbs = generateBreadcrumbs()

  // Only show breadcrumbs when sidebar is collapsed
  if (!sidebarCollapsed) return null

  return (
    <nav className="flex items-center space-x-1 text-sm text-muted-foreground">
      <Link href="/" className="flex items-center hover:text-foreground">
        <Home className="h-4 w-4" />
      </Link>

      {breadcrumbs.map((crumb, index) => (
        <div key={crumb.href + index} className="flex items-center">
          <ChevronRight className="h-4 w-4 mx-1" />
          {index === breadcrumbs.length - 1 ? (
            <span className="font-medium text-foreground">{crumb.label}</span>
          ) : (
            <Link href={crumb.href} className="hover:text-foreground">
              {crumb.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  )
}
