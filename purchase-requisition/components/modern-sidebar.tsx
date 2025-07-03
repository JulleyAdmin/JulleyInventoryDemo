"use client"

import { CommandSeparator } from "@/components/ui/command"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChevronRight,
  ChevronLeft,
  ShoppingCart,
  FileText,
  Package,
  Users,
  BarChart3,
  Settings,
  FilePlus,
  FileCheck,
  Command,
  Search,
  Layers,
  Home,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useNavigation } from "./navigation-context"
import { Button } from "@/components/ui/button"
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
} from "@/components/ui/command-palette"
import { useTheme } from "@/app/purchase-requisition/create/theme-provider"

type WorkspaceType = {
  id: string
  name: string
  icon: React.ElementType
  pageGroups: PageGroupType[]
}

type PageGroupType = {
  id: string
  name: string
  icon: React.ElementType
  pages: PageType[]
}

type PageType = {
  id: string
  name: string
  icon: React.ElementType
  path: string
}

export function ModernSidebar() {
  const { theme } = useTheme()
  const {
    isCollapsed,
    toggleCollapse,
    activeWorkspace,
    activePageGroup,
    activePage,
    commandPaletteOpen,
    setCommandPaletteOpen,
  } = useNavigation()

  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null)

  // Define navigation structure
  const workspaces: WorkspaceType[] = [
    {
      id: "purchase-management",
      name: "Purchase Management",
      icon: ShoppingCart,
      pageGroups: [
        {
          id: "pr",
          name: "PR",
          icon: FileText,
          pages: [
            {
              id: "create-pr",
              name: "Create PR",
              icon: FilePlus,
              path: "/purchase-requisition/create",
            },
            {
              id: "approve-pr",
              name: "Approve PR",
              icon: FileCheck,
              path: "/purchase-requisition/approve",
            },
          ],
        },
        {
          id: "po",
          name: "PO",
          icon: Package,
          pages: [
            {
              id: "create-po",
              name: "Create PO",
              icon: FilePlus,
              path: "#",
            },
            {
              id: "manage-po",
              name: "Manage PO",
              icon: FileCheck,
              path: "#",
            },
          ],
        },
        {
          id: "vendors",
          name: "Vendors",
          icon: Users,
          pages: [
            {
              id: "vendor-list",
              name: "Vendor List",
              icon: Users,
              path: "#",
            },
          ],
        },
      ],
    },
    {
      id: "reports",
      name: "Reports",
      icon: BarChart3,
      pageGroups: [],
    },
    {
      id: "settings",
      name: "Settings",
      icon: Settings,
      pageGroups: [],
    },
  ]

  // Find all navigation items for command palette
  const allNavigationItems = workspaces.flatMap((workspace) =>
    workspace.pageGroups.flatMap((group) =>
      group.pages.map((page) => ({
        workspace,
        group,
        page,
      })),
    ),
  )

  return (
    <>
      <div
        className={cn(
          "h-screen border-r transition-all duration-300 ease-in-out bg-background/80 backdrop-blur-sm",
          isCollapsed ? "w-16" : "w-64",
        )}
      >
        {/* Sidebar Header */}
        <div className="h-16 border-b flex items-center justify-between px-4">
          <AnimatePresence initial={false}>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="flex items-center overflow-hidden"
              >
                <Layers className="h-6 w-6 text-primary mr-2" />
                <span className="font-semibold text-lg">CloudERP</span>
              </motion.div>
            )}
          </AnimatePresence>

          <Button variant="ghost" size="icon" onClick={toggleCollapse} className="rounded-full hover:bg-muted">
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        {/* Command Palette Trigger */}
        <div className="px-3 py-3">
          <Button
            variant="outline"
            className={cn(
              "w-full justify-start text-muted-foreground border border-input/50 bg-background hover:bg-accent hover:text-accent-foreground",
              isCollapsed ? "px-0 justify-center" : "px-3",
            )}
            onClick={() => setCommandPaletteOpen(true)}
          >
            <Search className="h-4 w-4 mr-2" />
            {!isCollapsed && (
              <>
                <span>Search...</span>
                <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                  <span className="text-xs">⌘</span>K
                </kbd>
              </>
            )}
          </Button>
        </div>

        {/* Navigation */}
        <div className="px-3 py-2">
          <nav className="space-y-6">
            {/* Home */}
            <Link
              href="#"
              className={cn(
                "flex items-center h-9 rounded-md px-3 text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                isCollapsed ? "justify-center" : "",
              )}
            >
              <Home className="h-5 w-5" />
              {!isCollapsed && <span className="ml-2">Home</span>}
            </Link>

            {/* Workspaces */}
            {workspaces.map((workspace) => (
              <div key={workspace.id} className="space-y-1">
                {/* Workspace Header */}
                <div
                  className={cn(
                    "flex items-center h-9 rounded-md px-3",
                    activeWorkspace === workspace.id
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground",
                    isCollapsed ? "justify-center" : "",
                  )}
                >
                  <workspace.icon className="h-5 w-5 flex-shrink-0" />
                  {!isCollapsed && <span className="ml-2 text-sm">{workspace.name}</span>}
                </div>

                {/* Page Groups */}
                {workspace.pageGroups.length > 0 && !isCollapsed && (
                  <div className="ml-4 space-y-1 pt-1">
                    {workspace.pageGroups.map((group) => (
                      <div
                        key={group.id}
                        className="space-y-1"
                        onMouseEnter={() => setHoveredGroup(group.id)}
                        onMouseLeave={() => setHoveredGroup(null)}
                      >
                        {/* Group Header */}
                        <div
                          className={cn(
                            "flex items-center h-8 rounded-md px-2 text-sm",
                            activePageGroup === group.id ? "text-foreground font-medium" : "text-muted-foreground",
                          )}
                        >
                          <group.icon className="h-4 w-4 flex-shrink-0" />
                          <span className="ml-2">{group.name}</span>
                        </div>

                        {/* Pages */}
                        <div className="ml-4 space-y-1">
                          {group.pages.map((page) => (
                            <Link
                              key={page.id}
                              href={page.path}
                              className={cn(
                                "flex items-center h-8 text-sm rounded-md px-2",
                                activePage === page.id
                                  ? "bg-accent text-accent-foreground font-medium"
                                  : "text-muted-foreground hover:bg-accent/50 hover:text-accent-foreground",
                              )}
                            >
                              <page.icon className="h-4 w-4 flex-shrink-0" />
                              <span className="ml-2">{page.name}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Collapsed Flyout Menus */}
                {isCollapsed && workspace.pageGroups.length > 0 && (
                  <div className="relative">
                    {workspace.pageGroups.map((group) => (
                      <div
                        key={group.id}
                        className="relative"
                        onMouseEnter={() => setHoveredGroup(group.id)}
                        onMouseLeave={() => setHoveredGroup(null)}
                      >
                        <Button
                          variant="ghost"
                          size="icon"
                          className={cn(
                            "w-full h-9 rounded-md",
                            activePageGroup === group.id ? "bg-accent text-accent-foreground" : "",
                          )}
                        >
                          <group.icon className="h-5 w-5" />
                        </Button>

                        {/* Flyout Menu */}
                        {hoveredGroup === group.id && (
                          <div className="absolute left-full top-0 ml-2 w-48 rounded-md border bg-popover p-2 shadow-md z-50">
                            <div className="font-medium px-2 py-1.5 text-sm">{group.name}</div>
                            <div className="mt-1">
                              {group.pages.map((page) => (
                                <Link
                                  key={page.id}
                                  href={page.path}
                                  className={cn(
                                    "flex items-center h-8 text-sm rounded-md px-2",
                                    activePage === page.id
                                      ? "bg-accent text-accent-foreground font-medium"
                                      : "text-muted-foreground hover:bg-accent/50 hover:text-accent-foreground",
                                  )}
                                >
                                  <page.icon className="h-4 w-4 flex-shrink-0" />
                                  <span className="ml-2">{page.name}</span>
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Command Palette */}
      <CommandDialog open={commandPaletteOpen} onOpenChange={setCommandPaletteOpen}>
        <CommandInput placeholder="Search all pages and commands..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Navigation">
            {allNavigationItems.map(({ workspace, group, page }) => (
              <Link key={page.id} href={page.path} onClick={() => setCommandPaletteOpen(false)}>
                <CommandItem>
                  <page.icon className="mr-2 h-4 w-4" />
                  <span>{page.name}</span>
                  <CommandShortcut>{`${workspace.name} › ${group.name}`}</CommandShortcut>
                </CommandItem>
              </Link>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Actions">
            <CommandItem>
              <Command className="mr-2 h-4 w-4" />
              <span>Toggle Command Palette</span>
              <CommandShortcut>⌘K</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
