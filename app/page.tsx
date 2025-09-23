'use client'

import { useRouter } from "next/navigation"
import { signOut, useSession } from "next-auth/react";
import { useEffect, useState } from "react";

import { IoIosLogOut } from "react-icons/io";
import { IoIosInformationCircleOutline } from "react-icons/io";


import { RiHome9Line } from "react-icons/ri";

import DashboardContent from "@/components/DashboardContent";
import AccountsContent from "@/components/AccountsContent";
import TransactionsContent from "@/components/TransactionsContent";
import ProfileContent from "@/components/ProfileContent";
import axios from "axios";
import type { IncomeInterface } from "@/models/Income";
import type { ExpenseInterface } from "@/models/Expense";

// Use the same Transaction interface as DashboardContent
interface Transaction {
  type: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  created_at: string;
}

// Type for TransactionsContent component
type TransactionContentType = IncomeInterface | ExpenseInterface;


export default function Home() {


  const sections = ["dashboard","transactions","accounts","profile","settings"]
  const [activeSection,setActiveSection] = useState(sections[0])
  const { status } = useSession();
  const [showProfile, setShowProfile] = useState(false)
  const router = useRouter();
  const [transactions,setTransactions] = useState<Transaction[]>([])
  
  useEffect(()=>{
    const fetchIncome = async()=>{

      const {data} = await axios.get('/api/get-income');

      if(!data) 
        console.log("Error receiving data");

      const incomeData = await data.income
      setTransactions((prev)=>[...prev,...incomeData])

    }

    fetchIncome();
  },[])


useEffect(()=>{
  const fetchExpense = async()=>{

    const {data} = await axios.get('/api/get-expense');

    if(!data) 
      console.log("Error receiving data");

    const expenseData = await data.expense
    setTransactions((prev)=>[...prev,...expenseData])

  }

  fetchExpense();
},[])
  


  const logout = () => {
    sessionStorage.clear();
    signOut();
    router.push('/')
  }

  useEffect(() => {
    // Redirect unauthenticated users to the login page
    if (status === "unauthenticated") {
      router.push('/login');
    }
    // Redirect authenticated users to dashboard
    if (status === "authenticated") {
      router.push('/');
    }

  }, [status, router]);

 
  // Show a loading spinner while the session is being fetched
  if (status === "loading") {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="flex flex-col items-center">
          {/* Loading spinner animation */}
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
          <p className="mt-4 text-gray-700 text-md">Loading...</p>
        </div>
      </div>
    );
  }

  // This page will redirect, but show header while redirecting
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile-first responsive header */}
      <header className="w-full h-16 md:h-20 flex relative justify-center px-4 md:px-12 items-center relative bg-white shadow-sm">
        {/* Mobile menu button - only visible on small screens */}
        <RiHome9Line 
          onClick={()=>setActiveSection('dashboard')} 
          className="cursor-pointer absolute left-4 md:left-16" 
          size={20} 
          color="black" 
          opacity={0.7}
        />
        
        {/* Navigation - responsive design */}
        <div className="flex items-center gap-1 md:gap-2 justify-between w-full max-w-sm md:w-96 h-8 md:h-10 px-2 md:px-4 rounded-2xl md:rounded-3xl shadow-lg shadow-blue-400/40 bg-white">
          <p className="text-xs md:text-sm cursor-pointer text-black/80 hover:text-black transition-colors" onClick={()=>setActiveSection('transactions')}>Transactions</p>
          <p className="text-xs md:text-sm cursor-pointer text-black/80 hover:text-black transition-colors" onClick={()=>setActiveSection('accounts')}>Accounts</p>
          <p className="text-xs md:text-sm cursor-pointer text-black/80 hover:text-black transition-colors" onClick={()=>setActiveSection('profile')}>Profile</p>
          <div className="relative">
            <p className="text-xs md:text-sm cursor-pointer text-black/80 hover:text-black transition-colors" onClick={() => setShowProfile((prev) => !prev)} >Settings</p>
            {
              showProfile && (
                <div className="absolute top-6 md:top-8 right-0 w-32 md:w-36 bg-white border border-gray-200 rounded-lg shadow-2xl px-2 py-3 md:py-4 gap-2 md:gap-4 flex flex-col justify-start items-start z-10">
                  <div className="flex items-center gap-2 cursor-pointer hover:bg-slate-200 w-full px-2 py-1 rounded transition-colors">
                    <span><IoIosInformationCircleOutline color="black" size={16} /></span>
                    <p className="text-xs md:text-sm">Profile</p>
                  </div>
                  <div className="flex items-center gap-2 cursor-pointer hover:bg-slate-200 w-full px-2 py-1 rounded transition-colors" onClick={logout}>
                    <span><IoIosLogOut color="red" size={16} /></span> 
                    <p className="text-xs md:text-sm">Logout</p>
                  </div>
                </div>
              )
            }
          </div>
        </div>
      </header>
      
      {/* Main content area - responsive container */}
      <main className="w-full min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)]">
        {
          activeSection === "dashboard" ? <DashboardContent transactions={transactions}/> :(
            activeSection === "transactions" ? <TransactionsContent transactions={transactions as unknown as TransactionContentType[]}/> :(
              activeSection === "accounts" ? <AccountsContent/> : <ProfileContent/>
            )
          )
        }
      </main>
    </div>
  );
}