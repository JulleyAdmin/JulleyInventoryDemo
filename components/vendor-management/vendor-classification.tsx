"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { 
  Tags, 
  Star, 
  TrendingUp, 
  TrendingDown, 
  Edit, 
  Save,
  X,
  Plus,
  Target,
  Award,
  AlertTriangle
} from "lucide-react"
import { 
  mockVendors, 
  classificationTiers, 
  classificationCategories, 
  classificationStatuses,
  type Vendor 
} from "@/data/vendor-data"

// Consistent date formatting function to prevent hydration mismatch
function formatDate(dateString: string): string {
  const date = new Date(dateString)
  const day = date.getDate().toString().padStart(2, '0')
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

export function VendorClassification() {
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingClassification, setEditingClassification] = useState({
    tier: '',
    category: '',
    status: '',
    tags: [] as string[],
    score: 0
  })
  const [newTag, setNewTag] = useState("")

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent"
    if (score >= 60) return "Good"
    if (score >= 40) return "Average"
    return "Poor"
  }

  const getTierBadgeVariant = (tier: string) => {
    switch (tier) {
      case 'A': return 'default'
      case 'B': return 'secondary'
      case 'C': return 'outline'
      default: return 'outline'
    }
  }

  const getCategoryBadgeVariant = (category: string) => {
    return category === 'CRITICAL' ? 'destructive' : 'secondary'
  }

  const openEditDialog = (vendor: Vendor) => {
    setSelectedVendor(vendor)
    setEditingClassification({
      tier: vendor.classification.tier,
      category: vendor.classification.category,
      status: vendor.classification.status,
      tags: [...vendor.classification.tags],
      score: vendor.classification.score
    })
    setIsEditDialogOpen(true)
  }

  const handleSaveClassification = () => {
    if (!selectedVendor) return
    
    console.log(`Updating classification for vendor ${selectedVendor.id}:`, editingClassification)
    // In real app, this would update the vendor classification
    
    setIsEditDialogOpen(false)
    setSelectedVendor(null)
  }

  const addTag = () => {
    if (newTag.trim() && !editingClassification.tags.includes(newTag.trim())) {
      setEditingClassification(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }))
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setEditingClassification(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const calculateAutoScore = (vendor: Vendor) => {
    // Simple scoring algorithm based on performance metrics
    const fulfillmentWeight = 0.3
    const qualityWeight = 0.25
    const deliveryWeight = 0.25
    const orderVolumeWeight = 0.2

    const fulfillmentScore = vendor.performance.fulfillmentRate
    const qualityScore = (vendor.performance.qualityScore / 5) * 100
    const deliveryScore = vendor.performance.onTimeDelivery
    const volumeScore = Math.min((vendor.performance.totalOrders / 50) * 100, 100)

    return Math.round(
      fulfillmentScore * fulfillmentWeight +
      qualityScore * qualityWeight +
      deliveryScore * deliveryWeight +
      volumeScore * orderVolumeWeight
    )
  }

  // Classification summary stats
  const classificationStats = {
    tierA: mockVendors.filter(v => v.classification.tier === 'A').length,
    tierB: mockVendors.filter(v => v.classification.tier === 'B').length,
    tierC: mockVendors.filter(v => v.classification.tier === 'C').length,
    critical: mockVendors.filter(v => v.classification.category === 'CRITICAL').length,
    preferred: mockVendors.filter(v => v.classification.status === 'PREFERRED').length,
    avgScore: Math.round(mockVendors.reduce((sum, v) => sum + v.classification.score, 0) / mockVendors.length)
  }

  return (
    <div className="space-y-6">
      {/* Classification Summary */}
      <div className="grid gap-4 md:grid-cols-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tier A</CardTitle>
            <Award className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{classificationStats.tierA}</div>
            <p className="text-xs text-muted-foreground">Premium vendors</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tier B</CardTitle>
            <Star className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{classificationStats.tierB}</div>
            <p className="text-xs text-muted-foreground">Good vendors</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tier C</CardTitle>
            <Target className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{classificationStats.tierC}</div>
            <p className="text-xs text-muted-foreground">Basic vendors</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{classificationStats.critical}</div>
            <p className="text-xs text-muted-foreground">Business critical</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Preferred</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{classificationStats.preferred}</div>
            <p className="text-xs text-muted-foreground">Preferred choice</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Score</CardTitle>
            <Tags className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{classificationStats.avgScore}</div>
            <p className="text-xs text-muted-foreground">Performance score</p>
          </CardContent>
        </Card>
      </div>

      {/* Classification Table */}
      <Card>
        <CardHeader>
          <CardTitle>Vendor Classification Matrix</CardTitle>
          <CardDescription>
            Manage vendor tiers, categories, and performance-based scoring
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendor</TableHead>
                <TableHead>Tier</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Performance</TableHead>
                <TableHead>Tags</TableHead>
                <TableHead>Last Review</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockVendors.map((vendor) => {
                const autoScore = calculateAutoScore(vendor)
                const scoreDiff = vendor.classification.score - autoScore
                
                return (
                  <TableRow key={vendor.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{vendor.displayName}</div>
                        <div className="text-sm text-muted-foreground">{vendor.vendorCode}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getTierBadgeVariant(vendor.classification.tier)}>
                        Tier {vendor.classification.tier}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getCategoryBadgeVariant(vendor.classification.category)}>
                        {vendor.classification.category.replace('_', ' ')}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {vendor.classification.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className={`font-medium ${getScoreColor(vendor.classification.score)}`}>
                          {vendor.classification.score}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          ({getScoreLabel(vendor.classification.score)})
                        </span>
                        {Math.abs(scoreDiff) > 5 && (
                          <div className="flex items-center gap-1">
                            {scoreDiff > 0 ? (
                              <TrendingUp className="h-3 w-3 text-green-500" />
                            ) : (
                              <TrendingDown className="h-3 w-3 text-red-500" />
                            )}
                            <span className="text-xs">
                              {scoreDiff > 0 ? '+' : ''}{scoreDiff}
                            </span>
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground w-12">Quality:</span>
                          <Progress value={vendor.performance.qualityScore * 20} className="h-1 flex-1" />
                          <span className="text-xs">{vendor.performance.qualityScore}/5</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground w-12">Delivery:</span>
                          <Progress value={vendor.performance.onTimeDelivery} className="h-1 flex-1" />
                          <span className="text-xs">{vendor.performance.onTimeDelivery}%</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {vendor.classification.tags.slice(0, 2).map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {vendor.classification.tags.length > 2 && (
                          <span className="text-xs text-muted-foreground">
                            +{vendor.classification.tags.length - 2} more
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {formatDate(vendor.classification.lastReviewDate)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => openEditDialog(vendor)}
                      >
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* AI Scoring Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>AI Scoring Recommendations</CardTitle>
          <CardDescription>
            Automated scoring suggestions based on performance metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockVendors
              .map(vendor => ({
                vendor,
                autoScore: calculateAutoScore(vendor),
                currentScore: vendor.classification.score
              }))
              .filter(({ autoScore, currentScore }) => Math.abs(autoScore - currentScore) > 10)
              .slice(0, 5)
              .map(({ vendor, autoScore, currentScore }) => (
                <div key={vendor.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">{vendor.displayName}</span>
                      <Badge variant="outline">{vendor.vendorCode}</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Current: {currentScore} • Suggested: {autoScore} • 
                      Difference: {autoScore > currentScore ? '+' : ''}{autoScore - currentScore}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {autoScore > currentScore ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    )}
                    <Button variant="outline" size="sm">
                      Apply Suggestion
                    </Button>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Edit Classification Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Vendor Classification</DialogTitle>
          </DialogHeader>
          {selectedVendor && (
            <div className="space-y-6">
              {/* Vendor Info */}
              <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                <div>
                  <h3 className="font-semibold">{selectedVendor.displayName}</h3>
                  <p className="text-sm text-muted-foreground">{selectedVendor.vendorCode}</p>
                </div>
                <div className="ml-auto">
                  <Badge variant="outline">{selectedVendor.type.replace('_', ' ')}</Badge>
                </div>
              </div>

              {/* Classification Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Tier</label>
                  <Select 
                    value={editingClassification.tier} 
                    onValueChange={(value) => setEditingClassification(prev => ({ ...prev, tier: value as 'A' | 'B' | 'C' }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {classificationTiers.map(tier => (
                        <SelectItem key={tier.value} value={tier.value}>
                          {tier.label} - {tier.description}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <Select 
                    value={editingClassification.category} 
                    onValueChange={(value) => setEditingClassification(prev => ({ ...prev, category: value as 'CRITICAL' | 'NON_CRITICAL' }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {classificationCategories.map(category => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label} - {category.description}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Status</label>
                  <Select 
                    value={editingClassification.status} 
                    onValueChange={(value) => setEditingClassification(prev => ({ ...prev, status: value as 'TRIAL' | 'PREFERRED' | 'STANDARD' }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {classificationStatuses.map(status => (
                        <SelectItem key={status.value} value={status.value}>
                          {status.label} - {status.description}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Score</label>
                  <div className="space-y-2">
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={editingClassification.score}
                      onChange={(e) => setEditingClassification(prev => ({ ...prev, score: parseInt(e.target.value) || 0 }))}
                    />
                    <div className="flex items-center gap-2 text-sm">
                      <span>AI Suggested:</span>
                      <span className="font-medium">{calculateAutoScore(selectedVendor)}</span>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setEditingClassification(prev => ({ ...prev, score: calculateAutoScore(selectedVendor) }))}
                      >
                        Use AI Score
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="text-sm font-medium mb-2 block">Tags</label>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add new tag..."
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addTag()}
                    />
                    <Button variant="outline" onClick={addTag}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {editingClassification.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="flex items-center gap-1">
                        {tag}
                        <X 
                          className="h-3 w-3 cursor-pointer" 
                          onClick={() => removeTag(tag)}
                        />
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Performance Metrics Display */}
              <div>
                <label className="text-sm font-medium mb-2 block">Performance Metrics (Read-only)</label>
                <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                  <div>
                    <div className="text-sm text-muted-foreground">Fulfillment Rate</div>
                    <div className="font-medium">{selectedVendor.performance.fulfillmentRate}%</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Quality Score</div>
                    <div className="font-medium">{selectedVendor.performance.qualityScore}/5</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">On-Time Delivery</div>
                    <div className="font-medium">{selectedVendor.performance.onTimeDelivery}%</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Total Orders</div>
                    <div className="font-medium">{selectedVendor.performance.totalOrders}</div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveClassification}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
} 