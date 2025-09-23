"use client"
import { useState } from "react"
import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Upload, TrendingUp, TrendingDown, Calendar, DollarSign, FileText, CreditCard } from "lucide-react"
import type { IncomeInterface } from "@/models/Income"
import type { ExpenseInterface } from "@/models/Expense"

// Union type for transactions
type Transaction = IncomeInterface | ExpenseInterface

const TransactionsContent = ({ transactions }: { transactions: Transaction[] }) => {
  const [selected, setSelected] = useState("income")
  const [incomeType, setIncomeType] = useState("regular")
  const [expenseType, setExpenseType] = useState("fixed")
  const [incomeCategory, setIncomeCategory] = useState("salary")
  const [expenseCategory, setExpenseCategory] = useState("rent")
  const [variableCategory, setVariableCategory] = useState("bonuses")
  const [expenseVariable, setExpenseVariable] = useState("groceries")
  const [paymentMethod, setPaymentMethod] = useState("cash")
  const [date, setDate] = useState("")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [receiptFile, setReceiptFile] = useState<File | null>(null)
  const [billFile, setBillFile] = useState<File | null>(null)

  const handleIncomeSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const formData = new FormData()

      formData.append("type", "income")
      formData.append("category", incomeType === "regular" ? incomeCategory : variableCategory)
      formData.append("date", date)
      formData.append("amount", amount)
      formData.append("description", description)
      formData.append("paymentMethod", paymentMethod)

      if (receiptFile) {
        formData.append("receipt", receiptFile)
      }

      const res = await fetch("/api/add-income", {
        method: "POST",
        body: formData,
      })

      const data = await res.json()
      if (!res.ok) {
        alert(data.error || "Something went wrong")
      } else {
        alert("Income saved successfully!")
        // Reset form
        setAmount("")
        setDescription("")
        setDate("")
        setReceiptFile(null)
      }
    } catch (err) {
      console.error(err)
      alert("Error submitting income form")
    }
  }

  const handleExpenseSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const formData = new FormData()

      formData.append("type", "expense")
      formData.append("category", expenseType === "fixed" ? expenseCategory : expenseVariable)
      formData.append("date", date)
      formData.append("amount", amount)
      formData.append("description", description)
      formData.append("paymentMethod", paymentMethod)

      if (billFile) {
        formData.append("bill", billFile)
      }

      const res = await fetch("/api/add-expense", {
        method: "POST",
        body: formData,
      })

      const data = await res.json()
      if (!res.ok) {
        alert(data.error || "Something went wrong")
      } else {
        alert("Expense saved successfully!")
        // Reset form
        setAmount("")
        setDescription("")
        setDate("")
        setBillFile(null)
      }
    } catch (err) {
      console.error(err)
      alert("Error submitting expense form")
    }
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6 md:space-y-8">
        {/* Header - responsive */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Transaction Management</h1>
          <p className="text-muted-foreground text-sm md:text-base">Track your income and expenses with precision</p>
        </div>

        {/* Main Form Card - responsive */}
        <Card className="shadow-lg border border-muted/20">
          <CardHeader className="pb-4 md:pb-6">
            <CardTitle className="flex items-center gap-2 md:gap-3 text-lg md:text-xl">
              <div className="p-2 bg-muted rounded-lg">
                {selected === "income" ? (
                  <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-foreground" />
                ) : (
                  <TrendingDown className="h-4 w-4 md:h-5 md:w-5 text-foreground" />
                )}
              </div>
              <span className="text-sm md:text-base">Add New {selected === "income" ? "Income" : "Expense"}</span>
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6 md:space-y-8">
            {/* Entry Type Toggle - responsive */}
            <div className="flex justify-center">
              <div className="bg-muted p-1 rounded-xl w-full max-w-sm">
                <div className="flex gap-1">
                  <Button
                    variant={selected === "income" ? "default" : "ghost"}
                    onClick={() => setSelected("income")}
                    className={`flex-1 px-3 md:px-6 py-2 text-xs md:text-sm rounded-lg transition-all ${
                      selected === "income"
                        ? "bg-gradient-to-r from-black via-gray-800 to-yellow-600 text-white shadow-md border-2 border-transparent hover:from-gray-900 hover:via-gray-700 hover:to-yellow-500"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <TrendingUp className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
                    <span className="hidden sm:inline">Income</span>
                    <span className="sm:hidden">+</span>
                  </Button>
                  <Button
                    variant={selected === "expense" ? "default" : "ghost"}
                    onClick={() => setSelected("expense")}
                    className={`flex-1 px-3 md:px-6 py-2 text-xs md:text-sm rounded-lg transition-all ${
                      selected === "expense"
                        ? "bg-gradient-to-r from-black via-gray-800 to-yellow-600 text-white shadow-md border-2 border-transparent hover:from-gray-900 hover:via-gray-700 hover:to-yellow-500"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <TrendingDown className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
                    <span className="hidden sm:inline">Expense</span>
                    <span className="sm:hidden">-</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Income Form - responsive */}
            {selected === "income" ? (
              <form onSubmit={handleIncomeSubmit} className="space-y-4 md:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="space-y-3">
                    <Label className="text-sm font-semibold text-foreground">Income Type</Label>
                    <Select value={incomeType} onValueChange={setIncomeType}>
                      <SelectTrigger className="h-11">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="regular" defaultValue={"regular"}>Regular Income</SelectItem>
                        <SelectItem value="variable">Variable Income</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-semibold text-foreground">Category</Label>
                    <RadioGroup
                      value={incomeType === "regular" ? incomeCategory : variableCategory}
                      onValueChange={incomeType === "regular" ? setIncomeCategory : setVariableCategory}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                      {incomeType === "regular" ? (
                        <>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="salary" id="salary" />
                            <Label htmlFor="salary" className="cursor-pointer text-sm">
                              Salary
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="freelance" id="freelance" />
                            <Label htmlFor="freelance" className="cursor-pointer text-sm">
                              Freelance
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="business" id="business" />
                            <Label htmlFor="business" className="cursor-pointer text-sm">
                              Investment/Dividend
                            </Label>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="bonuses" id="bonuses" />
                            <Label htmlFor="bonuses" className="cursor-pointer text-sm">
                              Bonuses
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="insurance payouts" id="insurance" />
                            <Label htmlFor="insurance" className="cursor-pointer text-sm">
                              Insurance Payouts
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="shares capital" id="shares" />
                            <Label htmlFor="shares" className="cursor-pointer text-sm">
                              Capital Gains
                            </Label>
                          </div>
                        </>
                      )}
                    </RadioGroup>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="space-y-3">
                    <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Date
                    </Label>
                    <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="h-11" />
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      Amount
                    </Label>
                    <Input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="h-11"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Description
                  </Label>
                  <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Add a description..."
                    className="min-h-[90px]"
                  />
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <CreditCard className="h-4 w-4" />
                    Payment Method
                  </Label>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                    <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                      <RadioGroupItem value="cash" id="cash-income" />
                      <Label htmlFor="cash-income" className="cursor-pointer text-sm">
                        Cash
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                      <RadioGroupItem value="savings" id="savings-income" />
                      <Label htmlFor="savings-income" className="cursor-pointer text-sm">
                        Savings
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                      <RadioGroupItem value="credit" id="credit-income" />
                      <Label htmlFor="credit-income" className="cursor-pointer text-sm">
                        Credit Card
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Upload className="h-4 w-4" />
                    Receipt Photo
                  </Label>
                  <div className="flex items-center gap-4">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      id="receipt-upload"
                      onChange={(e) => setReceiptFile(e.target.files?.[0] || null)}
                    />
                    <label
                      htmlFor="receipt-upload"
                      className="cursor-pointer bg-muted hover:bg-accent text-foreground px-5 py-2.5 text-sm rounded-lg transition-colors duration-200 inline-flex items-center gap-2 border"
                    >
                      <Upload className="h-4 w-4" />
                      Choose File
                    </label>
                    <span className="text-sm text-muted-foreground">
                      {receiptFile ? receiptFile.name : "No file chosen"}
                    </span>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-11 text-base font-semibold bg-gradient-to-r from-black via-gray-800 to-yellow-600 hover:from-gray-900 hover:via-gray-700 hover:to-yellow-500 text-white border-0 shadow-lg"
                >
                  Save Income
                </Button>
              </form>
            ) : (
              <form onSubmit={handleExpenseSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="space-y-3">
                    <Label className="text-sm font-semibold text-foreground">Expense Type</Label>
                    <Select value={expenseType}  onValueChange={setExpenseType}>
                      <SelectTrigger className="h-11">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fixed" defaultValue={"fixed"}>Fixed Expense</SelectItem>
                        <SelectItem value="variable" >Variable Expense</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-semibold text-foreground">Category</Label>
                    <RadioGroup
                      value={expenseType === "fixed" ? expenseCategory : expenseVariable}
                      onValueChange={expenseType === "fixed" ? setExpenseCategory : setExpenseVariable}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                      {expenseType === "fixed" ? (
                        <>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="rent" id="rent" />
                            <Label htmlFor="rent" className="cursor-pointer text-sm">
                              Rent/Mortgage
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="utilities" id="utilities" />
                            <Label htmlFor="utilities" className="cursor-pointer text-sm">
                              Utilities
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="bill" id="bill" />
                            <Label htmlFor="bill" className="cursor-pointer text-sm">
                              Internet/Phone
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="loan" id="loan" />
                            <Label htmlFor="loan" className="cursor-pointer text-sm">
                              Loan Repayment
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="education" id="education" />
                            <Label htmlFor="education" className="cursor-pointer text-sm">
                              Education
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="subscription" id="subscription" />
                            <Label htmlFor="subscription" className="cursor-pointer text-sm">
                              Subscription
                            </Label>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="groceries" id="groceries" />
                            <Label htmlFor="groceries" className="cursor-pointer text-sm">
                              Groceries
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="transportation" id="transportation" />
                            <Label htmlFor="transportation" className="cursor-pointer text-sm">
                              Transportation
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="healthcare" id="healthcare" />
                            <Label htmlFor="healthcare" className="cursor-pointer text-sm">
                              Healthcare
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="vehicle" id="vehicle" />
                            <Label htmlFor="vehicle" className="cursor-pointer text-sm">
                              Vehicle
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                            <RadioGroupItem value="accessories" id="accessories" />
                            <Label htmlFor="accessories" className="cursor-pointer text-sm">
                              Clothing
                            </Label>
                          </div>
                        </>
                      )}
                    </RadioGroup>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="space-y-3">
                    <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Date
                    </Label>
                    <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="h-11" />
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      Amount
                    </Label>
                    <Input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="h-11"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Description
                  </Label>
                  <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Add a description..."
                    className="min-h-[90px]"
                  />
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <CreditCard className="h-4 w-4" />
                    Payment Method
                  </Label>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                    <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                      <RadioGroupItem value="cash" id="cash-expense" />
                      <Label htmlFor="cash-expense" className="cursor-pointer text-sm">
                        Cash
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                      <RadioGroupItem value="savings" id="savings-expense" />
                      <Label htmlFor="savings-expense" className="cursor-pointer text-sm">
                        Savings
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-muted transition-colors">
                      <RadioGroupItem value="credit" id="credit-expense" />
                      <Label htmlFor="credit-expense" className="cursor-pointer text-sm">
                        Credit Card
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Upload className="h-4 w-4" />
                    Bill Photo
                  </Label>
                  <div className="flex items-center gap-4">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      id="bill-upload"
                      onChange={(e) => setBillFile(e.target.files?.[0] || null)}
                    />
                    <label
                      htmlFor="bill-upload"
                      className="cursor-pointer bg-muted hover:bg-accent text-foreground px-5 py-2.5 text-sm rounded-lg transition-colors duration-200 inline-flex items-center gap-2 border"
                    >
                      <Upload className="h-4 w-4" />
                      Choose File
                    </label>
                    <span className="text-sm text-muted-foreground">{billFile ? billFile.name : "No file chosen"}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-11 text-base font-semibold bg-gradient-to-r from-black via-gray-800 to-yellow-600 hover:from-gray-900 hover:via-gray-700 hover:to-yellow-500 text-white border-0 shadow-lg"
                >
                  Save Expense
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Transaction History Card - responsive */}
        <Card className="shadow-lg border-2 border-transparent bg-gradient-to-r from-black via-gray-800 to-yellow-600 p-[1px]">
          <div className="bg-background rounded-lg">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 md:gap-3 text-lg md:text-xl">
                <div className="p-2 bg-muted rounded-lg">
                  <FileText className="h-4 w-4 md:h-5 md:w-5 text-foreground" />
                </div>
                <span className="text-sm md:text-base">Recent Transactions</span>
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div className="space-y-3 md:space-y-4">
                {transactions
                  .sort((a: Transaction, b: Transaction) => {
                    // Sort by date field instead of created_at ObjectId
                    const dateA = new Date(a.date).getTime()
                    const dateB = new Date(b.date).getTime()
                    return dateB - dateA
                  })
                  .slice(0, 5)
                  .map((transaction: Transaction, index: number) => (
                    <div
                      key={index}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-3 md:p-4 bg-muted/30 rounded-xl border hover:shadow-md transition-all duration-200 hover:bg-muted/50 gap-2 sm:gap-0"
                    >
                      <div className="flex items-center gap-3 md:gap-4">
                        <div className="p-2 bg-muted rounded-lg">
                          {transaction.type === "income" ? (
                            <TrendingUp className="h-4 w-4 text-green-600" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-600" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                            <Badge
                              variant={transaction.type === "income" ? "default" : "secondary"}
                              className="text-xs w-fit"
                            >
                              {transaction.type === "income" ? "Income" : "Expense"}
                            </Badge>
                            <span className="font-semibold text-foreground text-sm truncate">{transaction.category}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{transaction.description}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(transaction?.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`text-base font-bold text-right sm:text-left ${
                          transaction.type === "income" ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {transaction.type === "income" ? "+" : "-"}Rs.{transaction.amount.toString()}
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default TransactionsContent
