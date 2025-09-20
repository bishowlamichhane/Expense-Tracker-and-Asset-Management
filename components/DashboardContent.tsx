'use client'

import { useEffect, useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { MdOutlineFindInPage } from "react-icons/md";

import Cube from "@/components/ui/Cube";
import {  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle, } from "@/components/ui/card";
import axios from "axios";

  const ExpenseBarChart = dynamic(()=>import('@/components/ui/ExpenseBarChart'),{
    ssr: false,
  });

  const IncomePieChart = dynamic(()=>import('@/components/ui/IncomePieChart'),{
    ssr: false,
  });

  const LineGraph = dynamic(()=>import('@/components/ui/LineGraph'),{
    ssr: false,
  });


interface DashboardContentProps {
  transactions: any[];
}

const DashboardContent = ({ transactions }: DashboardContentProps) => {
  console.log(transactions)
    const SalaryValue = 4000
    const FreelanceValue = 6000
    const InvestmentsValue= 2000
    const OtherVaule= 1000

    // Create data array for the pie chart
   
    const [asset,setAsset] = useState<any []>([])
    const [income,setIncome] = useState<any []>([]); 
    const [loading,setLoading] = useState(true);
    const [holdBalance,setHoldBalance] = useState(0)
    const [incomeThisMonth,setIncomeThisMonth] = useState(0);
    const [assetsReady, setAssetsReady] = useState(false)
    const [transactionsReady, setTransactionsReady] = useState(false)








   useEffect(()=>{
    const fetchCashAsset = async ()=>{

      try { 
        setLoading(true);
        
        
        const {data} = await axios.get('/api/get-asset');
        console.log(data.asset);

        const newAsset = data.asset
        setAsset(newAsset);
        const cash = (newAsset || []).find((a:any)=>a.name === 'cash')
        setHoldBalance(cash?.holdBalance || 0)
        console.log(newAsset)
        setLoading(false)
        setAssetsReady(true)
      } catch (error) {
        console.error("Failed to retrieve assets", error);
        
        
      }finally{
        setLoading(false)
      }

    }
    fetchCashAsset();
   },[])

   useEffect(() => {
    console.log('All transactions:', transactions)
    console.log('All assets:', asset)
    
    const incomeTransactions = transactions.filter((tran)=>(tran.type === "income"));

    console.log(incomeTransactions)
   const now = new Date();
   const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
   const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

   const incomeThisMonthTotal = incomeTransactions
     .filter((tran) => {
       const transactionDate = new Date(tran.date);
       return transactionDate >= startOfMonth && transactionDate < startOfNextMonth;
     })
     .reduce((sum, tran) => sum + (Number(tran.amount) || 0), 0);

   setIncomeThisMonth(incomeThisMonthTotal)


    setIncome(incomeTransactions)
    setLoading(false)
    setTransactionsReady(true)
    
  }, [transactions, asset])

  // Calculate net asset using only asset values (cash + stocks)
  const netAsset = useMemo(() => {
    const cashAssets = asset.filter((asset)=>asset.name === "cash")
    const stockAssets = asset.filter((asset)=>asset.name === "stocks")

    const netCashAssets = cashAssets.reduce((sum, asset)=> sum + asset.value, 0)
    const netStockAssets = stockAssets.reduce((sum, asset)=> sum + asset.value, 0)

    const finalNetAsset = netCashAssets + netStockAssets
    console.log('Final Net Asset (assets only):', finalNetAsset)

    return finalNetAsset
  }, [asset])



  // Calculate asset data for line graph
  const assetData = useMemo(() => {
    const cashAssets = asset.filter((asset)=>asset.name ==="cash" )
    const stockAssets = asset.filter((asset)=>asset.name ==="stocks" )
    
    const netCashAssets = cashAssets.reduce((sum,asset)=>sum+asset.value , 0);
    const netStockAssets = stockAssets.reduce((sum,asset)=>sum+asset.value , 0);
    
    const assetData = []
    if (netCashAssets > 0) {
      assetData.push({ name: 'cash', value: netCashAssets })
    }
    if (netStockAssets > 0) {
      assetData.push({ name: 'stocks', value: netStockAssets })
    }
    
    console.log('Asset data for line graph:', assetData)
    return assetData
  }, [asset])

  // unified loader depends only on assets and transactions readiness


     // Define colors for different income categories
     const categoryColors: { [key: string]: string } = {
       'salary': '#ffffff',
       'freelance': '#e5e7eb',
       'business': '#d1d5db',
       'bonuses': '#9ca3af',
       'insurance payouts': '#6b7280',
       'selling items': '#4b5563',
       'shares capital': '#374151'
     };

     let incomeData = income.map((inc)=>({
       name: inc.category,
       value: inc.amount,
       color: categoryColors[inc.category.toLowerCase()] || '#9ca3af'
     }))
     
     // If no income data, show some test data for debugging
     if (incomeData.length === 0 || !incomeData.some(item => item.value > 0)) {
       incomeData = [
         { name: 'Salary', value: 4000, color: '#ffffff' },
         { name: 'Freelance', value: 2000, color: '#e5e7eb' },
         { name: 'Investments', value: 1000, color: '#d1d5db' },
         { name: 'Other', value: 500, color: '#9ca3af' },
       ];
       console.log('Using fallback test data for pie chart');
     }
     
     console.log('Income data for pie chart:', incomeData)
     console.log('Income array:', income)
     console.log('Income data length:', incomeData.length)
     console.log('Income data has values > 0:', incomeData.some(item => item.value > 0))

    const [result,setResult ] =useState('')
    const [isSummarizing, setIsSummarizing] = useState(false)
    
    useEffect(()=>{
        const fetchResponse = async () => {
          // Create dynamic input based on actual income data
          if (incomeData.length === 0) {
            setResult('No income data available for analysis.');
            return;
          }

          const dataPoints = incomeData.map(item => `${item.name} (₹${item.value.toLocaleString()})`).join(', ');
          const totalIncomeAmount = incomeData.reduce((sum, item) => sum + item.value, 0);

        
          const input = `Analyze the following pie chart data representing an individual's income sources and provide a summary. The data points are: ${dataPoints}. Total income: ₹${totalIncomeAmount.toLocaleString()}. Highlight the largest source of income and calculate the percentage that each source contributes to the total. Don't show calculation, just summary.`
      
          setIsSummarizing(true);
          setResult('');
      
          try {
            const response = await fetch('/api/gemini', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ prompt: input }),
            });
            
            const data  = await response.json();
            console.log(data)
            if (response.ok && data.success) {
              setResult(data.result);
            } else {
              console.error('API Error:', data.error);
              setResult('Unable to generate analysis at this time.');
            }
          } catch (error) {
            console.error('Fetch Error:', error);
            setResult('Unable to generate analysiss at this time.');
          }
    
          setIsSummarizing(false);
        };
        
        fetchResponse();
      },[income.length])
    

      



  const allReady = assetsReady && transactionsReady

  return (
   
    <main className="py-2 px-12 flex justify-start h-[calc(100vh-5rem)] gap-4">
    {!allReady ? (
      <div className="w-full h-full flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-600">
          <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-gray-400"></div>
          <span>Preparing your dashboard...</span>
        </div>
      </div>
    ) : (
    <>
    <div className="w-7/11 flex flex-col py-4 justify-start gap-2 h-full">
      {/* Container for the cards */}
      <div className="flex justify-between h-50 w-full">
        {/* Your Card components here */}
        <div className="w-56 h-14">
          <Card className="shadow-lg shadow-blue-400/40 rounded-lg">
            <CardHeader>
              <CardTitle>Total Income</CardTitle>
              <CardDescription>Income this month</CardDescription>
            </CardHeader>
            <CardContent>+{incomeThisMonth.toLocaleString()}</CardContent>
          </Card>
        </div>
        <div className="w-56 h-14">
        <Card className="shadow-lg shadow-blue-400/40 rounded-lg">              <CardHeader>
              <CardTitle>Total Expenses</CardTitle>
              <CardDescription>Expenses this month</CardDescription>
            </CardHeader>
            <CardContent>-36000</CardContent>
          </Card>
        </div>
        <div className="w-66 h-14 ">
          <Card className="bg-black text-white shadow-lg shadow-blue-400/40 rounded-lg">
            <CardHeader>
              <CardTitle className="text-[#fbc401]">Hold Balance</CardTitle>
              <CardDescription className="text-white">Remaining Balance</CardDescription>
            </CardHeader>
            <CardContent className="">{holdBalance}</CardContent>
          </Card>
        </div>
      </div>

      {/* This is the div for the graph, now a sibling to the cards container */}
      <div className="h-full w-full flex flex-col  relative  shadow-xl    shadow-blue-400/40 rounded-lg px-4">
        {/* Net Asset Management Header */}
        <div className="px-4 py-2 overflow-hidden flex justify-between rounded-xl w-full h-16 mb-2">
          <div className="flex flex-col items-start gap-1">
           <h1 className="font-semibold text-lg text-gray-600">Net Asset Management</h1>
           <p className="text-sm text-gray-500">Track your asset performance over time</p>
          </div>
          <div className="w-56 h-14 rounded-xl shadow-xl bg-gradient-to-r from-black from-0% via-black via-50% to-yellow-600/30 to-100% py-4 shadow-blue-400/40 flex justify-center items-center">
            <p className="text-xl font-semibold text-white">Rs. {loading ? "------" : netAsset.toLocaleString()}</p>
          </div>
        </div>

        {/* Line Chart for Asset Performance */}
        <div className="flex-1 min-h-0">
          {assetData.length > 0 ? (
            
            <LineGraph data={assetData} />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-gray-500">No asset data available</div>
            </div>
          )}
        </div>
          
        <div className="w-30 absolute shadow-grey-700 shadow-md top-1/2 -right-30 h-30 rounded-full -translate-x-1/2 -translate-y-7/8 bg-white  z-99">
          <Cube />
        </div>
       
      </div>
    </div>
    <div className="w-4/11 h-full relative overflow-hidden flex "  >
      <IncomePieChart data={incomeData} result={result} isSummarizing={isSummarizing} />
        
    </div>
    </>
    )}
  </main>
  )
}

export default DashboardContent
