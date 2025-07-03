"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, ArrowRight, Trash2, Info, ChevronDown, ChevronUp } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface LifecycleRulesTabProps {
  onRulesChange?: () => void
}

interface Rule {
  id: number
  from: string
  to: string
  condition: string
  value: string
  period: string
}

export function LifecycleRulesTab({ onRulesChange = () => {} }: LifecycleRulesTabProps) {
  const [rules, setRules] = useState<Rule[]>([
    { id: 1, from: "new", to: "active", condition: "transactions", value: "3", period: "90" },
    { id: 2, from: "active", to: "phaseout", condition: "inactivity", value: "180", period: "days" },
    { id: 3, from: "phaseout", to: "obsolete", condition: "inactivity", value: "365", period: "days" },
  ])
  const [isAdvancedRulesExpanded, setIsAdvancedRulesExpanded] = useState(false)

  const addRule = () => {
    const newRule = {
      id: Date.now(),
      from: "new",
      to: "active",
      condition: "transactions",
      value: "3",
      period: "90",
    }
    setRules([...rules, newRule])
    onRulesChange()
  }

  const removeRule = (id: number) => {
    setRules(rules.filter((rule) => rule.id !== id))
    onRulesChange()
  }

  const updateRule = (id: number, field: keyof Rule, value: string) => {
    setRules(rules.map((rule) => (rule.id === id ? { ...rule, [field]: value } : rule)))
    onRulesChange()
  }

  // Function to get the state label with appropriate styling
  const getStateLabel = (state: string) => {
    switch (state) {
      case "new":
        return (
          <Badge variant="outline" className="bg-blue-50 text-blue-700">
            New
          </Badge>
        )
      case "active":
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700">
            Active
          </Badge>
        )
      case "phaseout":
        return (
          <Badge variant="outline" className="bg-amber-50 text-amber-700">
            Phase Out
          </Badge>
        )
      case "obsolete":
        return (
          <Badge variant="outline" className="bg-red-50 text-red-700">
            Obsolete
          </Badge>
        )
      default:
        return <Badge variant="outline">{state}</Badge>
    }
  }

  // Function to generate a human-readable interpretation of the rule
  const getRuleInterpretation = (rule: Rule) => {
    const fromState = rule.from.charAt(0).toUpperCase() + rule.from.slice(1)
    const toState = rule.to.charAt(0).toUpperCase() + rule.to.slice(1)

    switch (rule.condition) {
      case "transactions":
        return (
          <span>
            When an item is <strong>{fromState}</strong>, move it to <strong>{toState}</strong> if it has{" "}
            <strong>at least {rule.value} transactions</strong> within <strong>{rule.period} days</strong>.
          </span>
        )
      case "inactivity":
        return (
          <span>
            When an item is <strong>{fromState}</strong>, move it to <strong>{toState}</strong> if it has{" "}
            <strong>no activity for {rule.value} days</strong> or more.
          </span>
        )
      case "stocklevel":
        return (
          <span>
            When an item is <strong>{fromState}</strong>, move it to <strong>{toState}</strong> if its{" "}
            <strong>stock level falls below {rule.value} units</strong>.
          </span>
        )
      default:
        return (
          <span>
            Custom rule from {fromState} to {toState}
          </span>
        )
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Lifecycle State Transitions</CardTitle>
              <CardDescription>Define rules for transitioning items between lifecycle states</CardDescription>
            </div>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Info className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="left" className="max-w-sm">
                  <p>
                    Lifecycle states define the stages an item goes through during its inventory lifecycle. Rules
                    determine when items automatically transition between states.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex justify-center items-center gap-4 p-3 bg-muted/50 rounded-md">
              <Badge variant="outline" className="bg-blue-50 text-blue-700">
                New
              </Badge>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <Badge variant="outline" className="bg-green-50 text-green-700">
                Active
              </Badge>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <Badge variant="outline" className="bg-amber-50 text-amber-700">
                Phase Out
              </Badge>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <Badge variant="outline" className="bg-red-50 text-red-700">
                Obsolete
              </Badge>
            </div>

            <div className="space-y-4">
              {rules.map((rule) => (
                <Card key={rule.id} className="border">
                  <CardContent className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                      <div className="md:col-span-2">
                        <label className="text-xs text-muted-foreground mb-1 block">From State</label>
                        <Select value={rule.from} onValueChange={(value) => updateRule(rule.id, "from", value)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="new">New</SelectItem>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="phaseout">Phase Out</SelectItem>
                            <SelectItem value="obsolete">Obsolete</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex justify-center md:col-span-1">
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      </div>

                      <div className="md:col-span-2">
                        <label className="text-xs text-muted-foreground mb-1 block">To State</label>
                        <Select value={rule.to} onValueChange={(value) => updateRule(rule.id, "to", value)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="new">New</SelectItem>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="phaseout">Phase Out</SelectItem>
                            <SelectItem value="obsolete">Obsolete</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="md:col-span-2">
                        <label className="text-xs text-muted-foreground mb-1 block">Condition</label>
                        <Select
                          value={rule.condition}
                          onValueChange={(value) => updateRule(rule.id, "condition", value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="transactions">Transactions</SelectItem>
                            <SelectItem value="inactivity">Inactivity</SelectItem>
                            <SelectItem value="stocklevel">Stock Level</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="md:col-span-2">
                        <label className="text-xs text-muted-foreground mb-1 block">Value</label>
                        <Input
                          type="number"
                          value={rule.value}
                          onChange={(e) => updateRule(rule.id, "value", e.target.value)}
                        />
                      </div>

                      {rule.condition === "transactions" && (
                        <div className="md:col-span-2">
                          <label className="text-xs text-muted-foreground mb-1 block">Period (days)</label>
                          <Input
                            type="number"
                            value={rule.period}
                            onChange={(e) => updateRule(rule.id, "period", e.target.value)}
                          />
                        </div>
                      )}

                      <div className={`md:col-span-${rule.condition === "transactions" ? "1" : "3"} flex justify-end`}>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeRule(rule.id)}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Direct interpretation statement without title */}
                    <div className="mt-4 p-3 bg-muted/30 rounded-md text-sm text-foreground">
                      {getRuleInterpretation(rule)}
                    </div>
                  </CardContent>
                </Card>
              ))}

              <Button variant="outline" onClick={addRule} className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add Rule
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>Advanced Lifecycle Rules</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsAdvancedRulesExpanded(!isAdvancedRulesExpanded)}
              className="h-8 w-8 p-0"
            >
              {isAdvancedRulesExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>

        {isAdvancedRulesExpanded && (
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-medium mb-2">Conditional Rules</h3>
                <p className="text-sm text-muted-foreground mb-3">Create complex rules with multiple conditions</p>

                <Card className="border border-dashed border-muted">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700">
                        New
                      </Badge>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        Active
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-primary/20 text-primary border-primary/30">IF</Badge>
                        <span className="text-sm">Has at least 3 transactions in 90 days</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-primary/20 text-primary border-primary/30">AND</Badge>
                        <span className="text-sm">Total value {">"} $1,000</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-primary/20 text-primary border-primary/30">OR</Badge>
                        <span className="text-sm">Has been in stock for {">"} 180 days</span>
                      </div>
                    </div>

                    <div className="mt-3 flex justify-end">
                      <Button variant="outline" size="sm" disabled>
                        Edit Rule
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-2">Manual Override Rules</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Define conditions when manual overrides require approval
                </p>

                <Card className="border border-dashed border-muted">
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Require approval for C → A reclassification</span>
                        <Badge>Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Require approval for Obsolete → Active reclassification</span>
                        <Badge>Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">
                          Require approval for any manual classification of items {">"} $10,000
                        </span>
                        <Badge>Enabled</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}
