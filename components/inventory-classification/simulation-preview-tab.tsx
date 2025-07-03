"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Download, Search, RefreshCw, ArrowUpDown } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"

interface SimulationPreviewTabProps {
  isLoading?: boolean
}

// Mock data for the simulation results
const mockSimulationResults = {
  totalItems: 1248,
  affectedItems: 187,
  classChanges: {
    aToB: 23,
    aToC: 5,
    bToA: 31,
    bToC: 42,
    cToA: 8,
    cToB: 78,
  },
  beforeCounts: {
    a: 250,
    b: 375,
    c: 623,
  },
  afterCounts: {
    a: 264,
    b: 388,
    c: 596,
  },
}

// Mock data for affected items
const affectedItems = [
  { id: "ITM001", name: "Aluminum Sheet 3mm", currentClass: "B", newClass: "A", value: 12500, transactions: 45 },
  { id: "ITM002", name: "Steel Rod 10mm", currentClass: "A", newClass: "B", value: 8200, transactions: 28 },
  { id: "ITM003", name: "Copper Wire 2mm", currentClass: "C", newClass: "B", value: 5600, transactions: 32 },
  { id: "ITM004", name: "Plastic Resin Type A", currentClass: "B", newClass: "C", value: 3200, transactions: 12 },
  { id: "ITM005", name: "Rubber Gasket 5cm", currentClass: "C", newClass: "B", value: 4800, transactions: 36 },
  { id: "ITM006", name: "Glass Panel 50x50", currentClass: "B", newClass: "A", value: 9500, transactions: 22 },
  { id: "ITM007", name: "Ceramic Tile 30x30", currentClass: "C", newClass: "C", value: 2100, transactions: 8 },
  { id: "ITM008", name: "Wood Panel Oak", currentClass: "A", newClass: "A", value: 15000, transactions: 18 },
  { id: "ITM009", name: "Aluminum Profile", currentClass: "B", newClass: "A", value: 7800, transactions: 41 },
  { id: "ITM010", name: "Steel Pipe 20mm", currentClass: "A", newClass: "B", value: 6300, transactions: 25 },
  { id: "ITM011", name: "Copper Fitting", currentClass: "C", newClass: "B", value: 4200, transactions: 30 },
  { id: "ITM012", name: "Plastic Container", currentClass: "B", newClass: "C", value: 2800, transactions: 10 },
]

export function SimulationPreviewTab({ isLoading = false }: SimulationPreviewTabProps) {
  const [activeTab, setActiveTab] = useState("summary")
  const [searchQuery, setSearchQuery] = useState("")
  const [filterBy, setFilterBy] = useState("all")
  const [simulationResults, setSimulationResults] = useState<any>(null)
  const [progress, setProgress] = useState(0)

  // Handle loading state and progress
  useEffect(() => {
    if (isLoading) {
      setProgress(0)
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + 10
        })
      }, 200)
      return () => clearInterval(interval)
    } else if (progress >= 100) {
      // Set simulation results when loading is complete
      setTimeout(() => {
        setSimulationResults(mockSimulationResults)
      }, 300)
    }
  }, [isLoading, progress])

  // Reset simulation when component mounts
  useEffect(() => {
    // If not loading and no results, set results (for demo purposes)
    if (!isLoading && !simulationResults) {
      setSimulationResults(mockSimulationResults)
    }
  }, [isLoading, simulationResults])

  const filteredItems = affectedItems.filter((item) => {
    const matchesSearch =
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase())

    if (filterBy === "all") return matchesSearch
    if (filterBy === "upgraded")
      return (
        matchesSearch &&
        ((item.currentClass === "B" && item.newClass === "A") ||
          (item.currentClass === "C" && item.newClass === "B") ||
          (item.currentClass === "C" && item.newClass === "A"))
      )
    if (filterBy === "downgraded")
      return (
        matchesSearch &&
        ((item.currentClass === "A" && item.newClass === "B") ||
          (item.currentClass === "B" && item.newClass === "C") ||
          (item.currentClass === "A" && item.newClass === "C"))
      )
    if (filterBy === "unchanged") return matchesSearch && item.currentClass === item.newClass

    return matchesSearch
  })

  const getClassBadge = (classValue: string) => {
    switch (classValue) {
      case "A":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">A</Badge>
      case "B":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">B</Badge>
      case "C":
        return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">C</Badge>
      default:
        return <Badge variant="outline">N/A</Badge>
    }
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Running Simulation</CardTitle>
          <CardDescription>Please wait while we analyze your inventory data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col items-center justify-center py-8">
            <div className="w-full max-w-md space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span>Analyzing inventory data...</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
              <div className="text-center text-sm text-muted-foreground">
                This may take a few moments depending on the size of your inventory
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-muted/30">
              <CardContent className="p-6 flex flex-col items-center justify-center min-h-[120px]">
                <div className="animate-pulse bg-muted h-8 w-16 rounded mb-2"></div>
                <div className="animate-pulse bg-muted h-4 w-24 rounded"></div>
              </CardContent>
            </Card>
            <Card className="bg-muted/30">
              <CardContent className="p-6 flex flex-col items-center justify-center min-h-[120px]">
                <div className="animate-pulse bg-muted h-8 w-16 rounded mb-2"></div>
                <div className="animate-pulse bg-muted h-4 w-24 rounded"></div>
              </CardContent>
            </Card>
            <Card className="bg-muted/30">
              <CardContent className="p-6 flex flex-col items-center justify-center min-h-[120px]">
                <div className="animate-pulse bg-muted h-8 w-16 rounded mb-2"></div>
                <div className="animate-pulse bg-muted h-4 w-24 rounded"></div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!simulationResults) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Simulation Results</CardTitle>
          <CardDescription>Click "Run Simulation" to see the impact of your classification settings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <RefreshCw className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No Simulation Results</h3>
            <p className="text-muted-foreground max-w-md mb-6">
              Run a simulation to see how your classification settings will affect your inventory items.
            </p>
            <Button disabled>View Results</Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Simulation Results</CardTitle>
              <CardDescription>Impact of classification changes on your inventory</CardDescription>
            </div>
            <Button variant="outline" onClick={() => setSimulationResults(null)}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Run New Simulation
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="summary">Summary</TabsTrigger>
              <TabsTrigger value="affected">Affected Items</TabsTrigger>
            </TabsList>

            <TabsContent value="summary" className="pt-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Class A Items</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div className="text-2xl font-bold">{simulationResults.afterCounts.a}</div>
                      <div className="flex items-center">
                        <span className="text-sm text-muted-foreground mr-2">
                          Before: {simulationResults.beforeCounts.a}
                        </span>
                        {simulationResults.afterCounts.a > simulationResults.beforeCounts.a ? (
                          <Badge className="bg-green-100 text-green-800">
                            +{simulationResults.afterCounts.a - simulationResults.beforeCounts.a}
                          </Badge>
                        ) : simulationResults.afterCounts.a < simulationResults.beforeCounts.a ? (
                          <Badge className="bg-red-100 text-red-800">
                            -{simulationResults.beforeCounts.a - simulationResults.afterCounts.a}
                          </Badge>
                        ) : (
                          <Badge variant="outline">No change</Badge>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {((simulationResults.afterCounts.a / simulationResults.totalItems) * 100).toFixed(1)}% of total
                      inventory
                    </p>
                    <div className="mt-2 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500"
                        style={{
                          width: `${(simulationResults.afterCounts.a / simulationResults.totalItems) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Class B Items</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div className="text-2xl font-bold">{simulationResults.afterCounts.b}</div>
                      <div className="flex items-center">
                        <span className="text-sm text-muted-foreground mr-2">
                          Before: {simulationResults.beforeCounts.b}
                        </span>
                        {simulationResults.afterCounts.b > simulationResults.beforeCounts.b ? (
                          <Badge className="bg-green-100 text-green-800">
                            +{simulationResults.afterCounts.b - simulationResults.beforeCounts.b}
                          </Badge>
                        ) : simulationResults.afterCounts.b < simulationResults.beforeCounts.b ? (
                          <Badge className="bg-red-100 text-red-800">
                            -{simulationResults.beforeCounts.b - simulationResults.afterCounts.b}
                          </Badge>
                        ) : (
                          <Badge variant="outline">No change</Badge>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {((simulationResults.afterCounts.b / simulationResults.totalItems) * 100).toFixed(1)}% of total
                      inventory
                    </p>
                    <div className="mt-2 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500"
                        style={{
                          width: `${(simulationResults.afterCounts.b / simulationResults.totalItems) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Class C Items</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div className="text-2xl font-bold">{simulationResults.afterCounts.c}</div>
                      <div className="flex items-center">
                        <span className="text-sm text-muted-foreground mr-2">
                          Before: {simulationResults.beforeCounts.c}
                        </span>
                        {simulationResults.afterCounts.c > simulationResults.beforeCounts.c ? (
                          <Badge className="bg-green-100 text-green-800">
                            +{simulationResults.afterCounts.c - simulationResults.beforeCounts.c}
                          </Badge>
                        ) : simulationResults.afterCounts.c < simulationResults.beforeCounts.c ? (
                          <Badge className="bg-red-100 text-red-800">
                            -{simulationResults.beforeCounts.c - simulationResults.afterCounts.c}
                          </Badge>
                        ) : (
                          <Badge variant="outline">No change</Badge>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {((simulationResults.afterCounts.c / simulationResults.totalItems) * 100).toFixed(1)}% of total
                      inventory
                    </p>
                    <div className="mt-2 h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-500"
                        style={{
                          width: `${(simulationResults.afterCounts.c / simulationResults.totalItems) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="mt-6">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Classification Changes</CardTitle>
                  <CardDescription>Summary of items changing classification</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="flex items-center justify-between p-3 bg-muted/30 rounded-md">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-blue-100 text-blue-800">A</Badge>
                        <span>→</span>
                        <Badge className="bg-green-100 text-green-800">B</Badge>
                      </div>
                      <div className="font-medium">{simulationResults.classChanges.aToB}</div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/30 rounded-md">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-blue-100 text-blue-800">A</Badge>
                        <span>→</span>
                        <Badge className="bg-amber-100 text-amber-800">C</Badge>
                      </div>
                      <div className="font-medium">{simulationResults.classChanges.aToC}</div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/30 rounded-md">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-100 text-green-800">B</Badge>
                        <span>→</span>
                        <Badge className="bg-blue-100 text-blue-800">A</Badge>
                      </div>
                      <div className="font-medium">{simulationResults.classChanges.bToA}</div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/30 rounded-md">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-100 text-green-800">B</Badge>
                        <span>→</span>
                        <Badge className="bg-amber-100 text-amber-800">C</Badge>
                      </div>
                      <div className="font-medium">{simulationResults.classChanges.bToC}</div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/30 rounded-md">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-amber-100 text-amber-800">C</Badge>
                        <span>→</span>
                        <Badge className="bg-blue-100 text-blue-800">A</Badge>
                      </div>
                      <div className="font-medium">{simulationResults.classChanges.cToA}</div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/30 rounded-md">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-amber-100 text-amber-800">C</Badge>
                        <span>→</span>
                        <Badge className="bg-green-100 text-green-800">B</Badge>
                      </div>
                      <div className="font-medium">{simulationResults.classChanges.cToB}</div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-muted rounded-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-medium">Total Items Affected</h3>
                        <p className="text-sm text-muted-foreground">
                          {simulationResults.affectedItems} out of {simulationResults.totalItems} items will change
                          classification
                        </p>
                      </div>
                      <div>
                        <Badge className="text-lg px-3 py-1">
                          {Math.round((simulationResults.affectedItems / simulationResults.totalItems) * 100)}%
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end border-t pt-4">
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Report
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="affected" className="pt-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-base">Affected Items</CardTitle>
                      <CardDescription>Items that will change classification based on your settings</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          type="search"
                          placeholder="Search items..."
                          className="pl-8 w-[200px] md:w-[300px]"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>
                      <Select value={filterBy} onValueChange={setFilterBy}>
                        <SelectTrigger className="w-[150px]">
                          <SelectValue placeholder="Filter by" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All changes</SelectItem>
                          <SelectItem value="upgraded">Upgraded items</SelectItem>
                          <SelectItem value="downgraded">Downgraded items</SelectItem>
                          <SelectItem value="unchanged">Unchanged items</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[100px]">Item ID</TableHead>
                          <TableHead>Item Name</TableHead>
                          <TableHead className="text-center">Current Class</TableHead>
                          <TableHead className="text-center">New Class</TableHead>
                          <TableHead className="text-right">
                            <div className="flex items-center justify-end">
                              Value ($)
                              <ArrowUpDown className="ml-2 h-4 w-4" />
                            </div>
                          </TableHead>
                          <TableHead className="text-right">
                            <div className="flex items-center justify-end">
                              Transactions
                              <ArrowUpDown className="ml-2 h-4 w-4" />
                            </div>
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredItems.length > 0 ? (
                          filteredItems.map((item) => (
                            <TableRow key={item.id}>
                              <TableCell className="font-medium">{item.id}</TableCell>
                              <TableCell>{item.name}</TableCell>
                              <TableCell className="text-center">{getClassBadge(item.currentClass)}</TableCell>
                              <TableCell className="text-center">{getClassBadge(item.newClass)}</TableCell>
                              <TableCell className="text-right">${item.value.toLocaleString()}</TableCell>
                              <TableCell className="text-right">{item.transactions}</TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={6} className="text-center py-4 text-muted-foreground">
                              No items match your search criteria
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between border-t pt-4">
                  <div className="text-sm text-muted-foreground">
                    Showing {filteredItems.length} of {affectedItems.length} affected items
                  </div>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export to CSV
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
