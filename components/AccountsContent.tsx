"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { PlusCircle, TrendingUp, Wallet, Home } from "lucide-react"

const AccountsContent = () => {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    value: "",
    acquisitionDate: "",
    growthRate: "",
    notes: "",
  })
  const [message, setMessage] = useState("")

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const form = new FormData()
      Object.entries(formData).forEach(([key, value]) => {
        form.append(key, value)
      })

      const res = await fetch("/api/add-asset", {
        method: "POST",
        body: form,
      })

      const data = await res.json()
      if (res.ok) {
        setMessage("✅ Asset added successfully!")
        setFormData({
          name: "",
          type: "",
          value: "",
          acquisitionDate: "",
          growthRate: "",
          notes: "",
        })
      } else {
        setMessage(`❌ Error: ${data.error}`)
      }
    } catch (err) {
      console.error("Submit error:", err)
      setMessage("❌ Failed to add asset.")
    }
  }

  const getAssetIcon = (type: string) => {
    switch (type) {
      case "liquid":
        return <Wallet className="h-4 w-4" />
      case "investment":
        return <TrendingUp className="h-4 w-4" />
      case "physical":
        return <Home className="h-4 w-4" />
      default:
        return <PlusCircle className="h-4 w-4" />
    }
  }

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6 min-h-screen bg-background">
      <div className="space-y-2">
        <h1 className="text-lg md:text-xl font-semibold text-foreground">Asset Management</h1>
        <p className="text-xs md:text-sm text-muted-foreground">Add and track your financial assets</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <Card className="border-2 bg-gradient-to-r from-black to-yellow-600 p-[1px]">
          <div className="bg-background rounded-lg">
            <CardHeader className="pb-3 md:pb-4">
              <CardTitle className="text-base md:text-lg font-medium flex items-center gap-2">
                <PlusCircle className="h-4 w-4 md:h-5 md:w-5" />
                <span className="text-sm md:text-base">Add New Asset</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 md:space-y-4">
              <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Asset Type</Label>
                  <Select value={formData.type} onValueChange={(value) => handleChange("type", value)}>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Select asset type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="liquid">
                        <div className="flex items-center gap-2">
                          <Wallet className="h-4 w-4" />
                          Liquid Asset
                        </div>
                      </SelectItem>
                      <SelectItem value="investment">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4" />
                          Investment
                        </div>
                      </SelectItem>
                      <SelectItem value="physical">
                        <div className="flex items-center gap-2">
                          <Home className="h-4 w-4" />
                          Physical Asset
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Asset Name</Label>
                  <Select value={formData.name} onValueChange={(value) => handleChange("name", value)}>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Select asset name" />
                    </SelectTrigger>
                    <SelectContent>
                      <div className="px-2 py-1 text-xs font-medium text-muted-foreground">Liquid Assets</div>
                      <SelectItem value="cash">Cash</SelectItem>
                      <SelectItem value="Savings Account">Savings Account</SelectItem>

                      <div className="px-2 py-1 text-xs font-medium text-muted-foreground mt-2">Investments</div>
                      <SelectItem value="stocks">Stocks</SelectItem>
                      <SelectItem value="Mutual Funds">Mutual Funds</SelectItem>
                      <SelectItem value="Real Estate Investments">Real Estate Investments</SelectItem>
                      <SelectItem value="Cryptocurrencies">Cryptocurrencies</SelectItem>

                      <div className="px-2 py-1 text-xs font-medium text-muted-foreground mt-2">Physical Assets</div>
                      <SelectItem value="Primary Residence">Primary Residence</SelectItem>
                      <SelectItem value="Vehicles">Vehicles</SelectItem>
                      <SelectItem value="Valuable Collectibles">Valuable Collectibles</SelectItem>
                      <SelectItem value="Jewelry">Jewelry</SelectItem>
                      <SelectItem value="Business Ownership">Business Ownership</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Value</Label>
                  <Input
                    type="number"
                    value={formData.value}
                    onChange={(e) => handleChange("value", e.target.value)}
                    placeholder="Enter asset value"
                    className="h-10"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Acquisition Date</Label>
                  <Input
                    type="date"
                    value={formData.acquisitionDate}
                    onChange={(e) => handleChange("acquisitionDate", e.target.value)}
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Growth Rate (%)</Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={formData.growthRate}
                    onChange={(e) => handleChange("growthRate", e.target.value)}
                    placeholder="Annual growth rate"
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Notes</Label>
                  <Textarea
                    value={formData.notes}
                    onChange={(e) => handleChange("notes", e.target.value)}
                    placeholder="Additional notes about this asset"
                    rows={3}
                    className="resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-10 text-sm font-medium bg-gradient-to-r from-black to-yellow-600 hover:from-gray-900 hover:to-yellow-500 text-white"
                >
                  Add Asset
                </Button>
              </form>

              {message && (
                <div
                  className={`p-3 rounded-lg text-sm ${
                    message.includes("✅")
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {message}
                </div>
              )}
            </CardContent>
          </div>
        </Card>

        <Card className="border border-border">
          <CardHeader className="pb-3 md:pb-4">
            <CardTitle className="text-base md:text-lg font-medium">Asset Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 md:space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
                <div className="text-center p-3 md:p-4 rounded-lg bg-muted/50">
                  <Wallet className="h-5 w-5 md:h-6 md:w-6 mx-auto mb-2 text-blue-600" />
                  <div className="text-xs md:text-sm font-medium">Liquid</div>
                  <div className="text-xs text-muted-foreground">Cash & Savings</div>
                </div>
                <div className="text-center p-3 md:p-4 rounded-lg bg-muted/50">
                  <TrendingUp className="h-5 w-5 md:h-6 md:w-6 mx-auto mb-2 text-green-600" />
                  <div className="text-xs md:text-sm font-medium">Investment</div>
                  <div className="text-xs text-muted-foreground">Stocks & Funds</div>
                </div>
                <div className="text-center p-3 md:p-4 rounded-lg bg-muted/50">
                  <Home className="h-5 w-5 md:h-6 md:w-6 mx-auto mb-2 text-purple-600" />
                  <div className="text-xs md:text-sm font-medium">Physical</div>
                  <div className="text-xs text-muted-foreground">Property & Assets</div>
                </div>
              </div>
              <div className="text-center text-xs md:text-sm text-muted-foreground">
                Add your first asset to see detailed analytics
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default AccountsContent
