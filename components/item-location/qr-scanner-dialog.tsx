"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Camera, ScanLine, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/components/ui/use-toast"

interface QRScannerDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onScan: (code: string) => void
}

export function QRScannerDialog({ open, onOpenChange, onScan }: QRScannerDialogProps) {
  const [manualCode, setManualCode] = useState("")
  const [isScanning, setIsScanning] = useState(false)
  const { toast } = useToast()

  const handleManualSubmit = () => {
    if (manualCode.trim()) {
      onScan(manualCode.trim())
      setManualCode("")
      onOpenChange(false)
    }
  }

  const simulateScan = () => {
    setIsScanning(true)
    // Simulate scanning delay
    setTimeout(() => {
      const mockCode = `LOC-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
      onScan(mockCode)
      setIsScanning(false)
      onOpenChange(false)
    }, 2000)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ScanLine className="h-5 w-5" />
            Scan Location Code
          </DialogTitle>
          <DialogDescription>Scan a QR code or barcode to quickly assign items to a location</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Camera Scanner Section */}
          <div className="text-center space-y-4">
            <div className="relative bg-muted/50 rounded-lg p-8 border-2 border-dashed border-muted-foreground/30">
              {isScanning ? (
                <div className="space-y-4">
                  <div className="animate-pulse">
                    <ScanLine className="h-12 w-12 mx-auto text-primary" />
                  </div>
                  <div className="text-sm text-muted-foreground">Scanning for QR/Barcode...</div>
                  <Button variant="outline" size="sm" onClick={() => setIsScanning(false)}>
                    <X className="h-4 w-4 mr-2" />
                    Cancel Scan
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <Camera className="h-12 w-12 mx-auto text-muted-foreground" />
                  <div className="text-sm text-muted-foreground">Click to start camera and scan location code</div>
                  <Button onClick={simulateScan}>
                    <Camera className="h-4 w-4 mr-2" />
                    Start Camera
                  </Button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="outline">QR Code</Badge>
              <Badge variant="outline">Barcode</Badge>
              <Badge variant="outline">DataMatrix</Badge>
            </div>
          </div>

          {/* Manual Entry Section */}
          <div className="space-y-4">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or enter manually</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="manual-code">Location Code</Label>
              <div className="flex gap-2">
                <Input
                  id="manual-code"
                  placeholder="e.g., A-01-001, WH-MAIN-B-02"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleManualSubmit()
                    }
                  }}
                />
                <Button onClick={handleManualSubmit} disabled={!manualCode.trim()}>
                  Add
                </Button>
              </div>
            </div>
          </div>

          {/* Recent Locations */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Recent Locations</Label>
            <div className="flex flex-wrap gap-2">
              {["A-01-001", "B-02-003", "C-01-005"].map((code) => (
                <Button
                  key={code}
                  variant="outline"
                  size="sm"
                  className="text-xs"
                  onClick={() => {
                    onScan(code)
                    onOpenChange(false)
                  }}
                >
                  {code}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
