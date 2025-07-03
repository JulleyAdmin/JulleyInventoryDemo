"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Building, 
  User, 
  CreditCard, 
  Upload, 
  Save, 
  Send,
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  FileText,
  CheckCircle,
  AlertCircle,
  Plus,
  X
} from "lucide-react"
import Link from "next/link"
import { vendorTypes } from "@/data/vendor-data"

interface VendorFormData {
  // Basic Information
  legalName: string
  displayName: string
  gstin: string
  pan: string
  type: string
  
  // Contact Information
  contacts: Array<{
    name: string
    designation: string
    phone: string
    email: string
    isPrimary: boolean
  }>
  
  // Address
  address: {
    street: string
    city: string
    state: string
    pincode: string
    country: string
  }
  
  // Bank Details
  bankDetails: {
    bankName: string
    accountNumber: string
    ifscCode: string
    accountType: string
    branchName: string
    accountHolderName: string
  }
  
  // Documents
  documents: Array<{
    type: string
    file: File | null
    uploaded: boolean
  }>
}

export default function NewVendorPage() {
  const [currentTab, setCurrentTab] = useState("basic")
  const [formData, setFormData] = useState<VendorFormData>({
    legalName: "",
    displayName: "",
    gstin: "",
    pan: "",
    type: "",
    contacts: [{
      name: "",
      designation: "",
      phone: "",
      email: "",
      isPrimary: true
    }],
    address: {
      street: "",
      city: "",
      state: "",
      pincode: "",
      country: "India"
    },
    bankDetails: {
      bankName: "",
      accountNumber: "",
      ifscCode: "",
      accountType: "",
      branchName: "",
      accountHolderName: ""
    },
    documents: [
      { type: "PAN", file: null, uploaded: false },
      { type: "GST", file: null, uploaded: false },
      { type: "CHEQUE", file: null, uploaded: false },
      { type: "MSME", file: null, uploaded: false }
    ]
  })

  const [status, setStatus] = useState<"DRAFT" | "UNDER_REVIEW">("DRAFT")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const updateFormData = (section: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof VendorFormData],
        [field]: value
      }
    }))
  }

  const updateContact = (index: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      contacts: prev.contacts.map((contact, i) => 
        i === index ? { ...contact, [field]: value } : contact
      )
    }))
  }

  const addContact = () => {
    setFormData(prev => ({
      ...prev,
      contacts: [...prev.contacts, {
        name: "",
        designation: "",
        phone: "",
        email: "",
        isPrimary: false
      }]
    }))
  }

  const removeContact = (index: number) => {
    if (formData.contacts.length > 1) {
      setFormData(prev => ({
        ...prev,
        contacts: prev.contacts.filter((_, i) => i !== index)
      }))
    }
  }

  const handleFileUpload = (docType: string, file: File) => {
    setFormData(prev => ({
      ...prev,
      documents: prev.documents.map(doc => 
        doc.type === docType ? { ...doc, file, uploaded: true } : doc
      )
    }))
  }

  const calculateProgress = () => {
    const requiredFields = [
      formData.legalName,
      formData.gstin,
      formData.pan,
      formData.type,
      formData.contacts[0]?.name,
      formData.contacts[0]?.phone,
      formData.contacts[0]?.email,
      formData.address.street,
      formData.address.city,
      formData.address.state,
      formData.address.pincode,
      formData.bankDetails.bankName,
      formData.bankDetails.accountNumber,
      formData.bankDetails.ifscCode
    ]
    
    const filledFields = requiredFields.filter(field => field && field.trim() !== "").length
    const requiredDocs = formData.documents.filter(doc => doc.type === "PAN" || doc.type === "GST").length
    const uploadedDocs = formData.documents.filter(doc => (doc.type === "PAN" || doc.type === "GST") && doc.uploaded).length
    
    return Math.round(((filledFields + uploadedDocs) / (requiredFields.length + requiredDocs)) * 100)
  }

  const handleSaveDraft = async () => {
    setIsSubmitting(true)
    console.log("Saving draft:", formData)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setStatus("DRAFT")
    setIsSubmitting(false)
  }

  const handleSubmitForReview = async () => {
    setIsSubmitting(true)
    console.log("Submitting for review:", formData)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    setStatus("UNDER_REVIEW")
    setIsSubmitting(false)
  }

  const isFormValid = () => {
    return calculateProgress() >= 85 // Require at least 85% completion
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/inventory/admin/vendor-management">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Vendor Management
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Add New Vendor</h1>
            <p className="text-muted-foreground">Create and onboard a new vendor with complete information</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-sm text-muted-foreground">Completion</div>
            <div className="font-medium">{calculateProgress()}%</div>
          </div>
          <Progress value={calculateProgress()} className="w-24" />
          <Badge variant={status === "DRAFT" ? "secondary" : "default"}>
            {status === "DRAFT" ? "Draft" : "Under Review"}
          </Badge>
        </div>
      </div>

      {/* Form Tabs */}
      <Tabs value={currentTab} onValueChange={setCurrentTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic" className="flex items-center gap-2">
            <Building className="h-4 w-4" />
            Basic Info
          </TabsTrigger>
          <TabsTrigger value="contact" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Contact & Address
          </TabsTrigger>
          <TabsTrigger value="financial" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            Financial Details
          </TabsTrigger>
          <TabsTrigger value="documents" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Documents
          </TabsTrigger>
        </TabsList>

        {/* Basic Information Tab */}
        <TabsContent value="basic" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>
                Legal name, tax identifiers, and vendor classification
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="legalName">Legal Name *</Label>
                  <Input
                    id="legalName"
                    value={formData.legalName}
                    onChange={(e) => setFormData(prev => ({ ...prev, legalName: e.target.value }))}
                    placeholder="Enter legal company name"
                  />
                </div>
                <div>
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input
                    id="displayName"
                    value={formData.displayName}
                    onChange={(e) => setFormData(prev => ({ ...prev, displayName: e.target.value }))}
                    placeholder="Enter display name (optional)"
                  />
                </div>
                <div>
                  <Label htmlFor="gstin">GSTIN *</Label>
                  <Input
                    id="gstin"
                    value={formData.gstin}
                    onChange={(e) => setFormData(prev => ({ ...prev, gstin: e.target.value }))}
                    placeholder="Enter 15-digit GSTIN"
                    maxLength={15}
                  />
                </div>
                <div>
                  <Label htmlFor="pan">PAN *</Label>
                  <Input
                    id="pan"
                    value={formData.pan}
                    onChange={(e) => setFormData(prev => ({ ...prev, pan: e.target.value.toUpperCase() }))}
                    placeholder="Enter 10-digit PAN"
                    maxLength={10}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="type">Vendor Type *</Label>
                  <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select vendor type" />
                    </SelectTrigger>
                    <SelectContent>
                      {vendorTypes.map(type => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Contact & Address Tab */}
        <TabsContent value="contact" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>
                Primary and secondary contact persons
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {formData.contacts.map((contact, index) => (
                <div key={index} className="border rounded-lg p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">
                      Contact {index + 1}
                      {contact.isPrimary && <Badge variant="outline" className="ml-2">Primary</Badge>}
                    </h4>
                    {index > 0 && (
                      <Button variant="outline" size="sm" onClick={() => removeContact(index)}>
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Name *</Label>
                      <Input
                        value={contact.name}
                        onChange={(e) => updateContact(index, "name", e.target.value)}
                        placeholder="Contact person name"
                      />
                    </div>
                    <div>
                      <Label>Designation</Label>
                      <Input
                        value={contact.designation}
                        onChange={(e) => updateContact(index, "designation", e.target.value)}
                        placeholder="Job title"
                      />
                    </div>
                    <div>
                      <Label>Phone *</Label>
                      <Input
                        value={contact.phone}
                        onChange={(e) => updateContact(index, "phone", e.target.value)}
                        placeholder="+91 9876543210"
                      />
                    </div>
                    <div>
                      <Label>Email *</Label>
                      <Input
                        type="email"
                        value={contact.email}
                        onChange={(e) => updateContact(index, "email", e.target.value)}
                        placeholder="email@company.com"
                      />
                    </div>
                  </div>
                </div>
              ))}
              <Button variant="outline" onClick={addContact}>
                <Plus className="h-4 w-4 mr-2" />
                Add Another Contact
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Address</CardTitle>
              <CardDescription>
                Registered business address
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="street">Street Address *</Label>
                <Textarea
                  id="street"
                  value={formData.address.street}
                  onChange={(e) => updateFormData("address", "street", e.target.value)}
                  placeholder="Enter complete street address"
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    value={formData.address.city}
                    onChange={(e) => updateFormData("address", "city", e.target.value)}
                    placeholder="City name"
                  />
                </div>
                <div>
                  <Label htmlFor="state">State *</Label>
                  <Input
                    id="state"
                    value={formData.address.state}
                    onChange={(e) => updateFormData("address", "state", e.target.value)}
                    placeholder="State name"
                  />
                </div>
                <div>
                  <Label htmlFor="pincode">Pincode *</Label>
                  <Input
                    id="pincode"
                    value={formData.address.pincode}
                    onChange={(e) => updateFormData("address", "pincode", e.target.value)}
                    placeholder="6-digit pincode"
                    maxLength={6}
                  />
                </div>
                <div>
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    value={formData.address.country}
                    onChange={(e) => updateFormData("address", "country", e.target.value)}
                    placeholder="Country"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Financial Details Tab */}
        <TabsContent value="financial" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Bank Details</CardTitle>
              <CardDescription>
                Banking information for payments and transactions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="bankName">Bank Name *</Label>
                  <Input
                    id="bankName"
                    value={formData.bankDetails.bankName}
                    onChange={(e) => updateFormData("bankDetails", "bankName", e.target.value)}
                    placeholder="Bank name"
                  />
                </div>
                <div>
                  <Label htmlFor="branchName">Branch Name</Label>
                  <Input
                    id="branchName"
                    value={formData.bankDetails.branchName}
                    onChange={(e) => updateFormData("bankDetails", "branchName", e.target.value)}
                    placeholder="Branch name"
                  />
                </div>
                <div>
                  <Label htmlFor="accountNumber">Account Number *</Label>
                  <Input
                    id="accountNumber"
                    value={formData.bankDetails.accountNumber}
                    onChange={(e) => updateFormData("bankDetails", "accountNumber", e.target.value)}
                    placeholder="Account number"
                  />
                </div>
                <div>
                  <Label htmlFor="ifscCode">IFSC Code *</Label>
                  <Input
                    id="ifscCode"
                    value={formData.bankDetails.ifscCode}
                    onChange={(e) => updateFormData("bankDetails", "ifscCode", e.target.value.toUpperCase())}
                    placeholder="IFSC code"
                    maxLength={11}
                  />
                </div>
                <div>
                  <Label htmlFor="accountType">Account Type</Label>
                  <Select 
                    value={formData.bankDetails.accountType} 
                    onValueChange={(value) => updateFormData("bankDetails", "accountType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select account type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Current">Current Account</SelectItem>
                      <SelectItem value="Savings">Savings Account</SelectItem>
                      <SelectItem value="Overdraft">Overdraft Account</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="accountHolderName">Account Holder Name</Label>
                  <Input
                    id="accountHolderName"
                    value={formData.bankDetails.accountHolderName}
                    onChange={(e) => updateFormData("bankDetails", "accountHolderName", e.target.value)}
                    placeholder="As per bank records"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Documents Tab */}
        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Document Uploads</CardTitle>
              <CardDescription>
                Upload required and optional documents for verification
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {formData.documents.map((doc, index) => (
                  <div key={doc.type} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        {doc.type} Certificate
                        {(doc.type === "PAN" || doc.type === "GST") && (
                          <Badge variant="destructive" className="text-xs">Required</Badge>
                        )}
                      </h4>
                      {doc.uploaded && (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      )}
                    </div>
                    
                    <div className="space-y-3">
                      <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-4 text-center">
                        <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <div className="text-sm">
                          {doc.uploaded ? (
                            <div className="text-green-600">
                              <CheckCircle className="h-4 w-4 inline mr-1" />
                              File uploaded successfully
                            </div>
                          ) : (
                            <>
                              <p className="text-muted-foreground">
                                Drop {doc.type} file here or click to upload
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">
                                PDF, JPG, PNG (Max 5MB)
                              </p>
                            </>
                          )}
                        </div>
                      </div>
                      
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (file) {
                            handleFileUpload(doc.type, file)
                          }
                        }}
                        className="hidden"
                        id={`file-${doc.type}`}
                      />
                      
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => document.getElementById(`file-${doc.type}`)?.click()}
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        {doc.uploaded ? "Replace File" : "Upload File"}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              * Required fields must be completed before submission
            </div>
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={handleSaveDraft}
                disabled={isSubmitting}
              >
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button 
                onClick={handleSubmitForReview}
                disabled={!isFormValid() || isSubmitting}
              >
                <Send className="h-4 w-4 mr-2" />
                {isSubmitting ? "Submitting..." : "Submit for Review"}
              </Button>
            </div>
          </div>
          
          {!isFormValid() && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center gap-2 text-yellow-800">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm">
                  Please complete all required fields and upload PAN & GST certificates to submit for review.
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
} 