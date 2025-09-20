'use client'

import { useRouter } from "next/navigation"
import { signOut, useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { FaRegUser } from "react-icons/fa6";
import { IoIosLogOut } from "react-icons/io";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { IoMdAdd } from "react-icons/io";
import dynamic from "next/dynamic";


import DashboardContent from "@/components/DashboardContent";
import AccountsContent from "@/components/AccountsContent";
import TransactionsContent from "@/components/TransactionsContent";
import ProfileContent from "@/components/ProfileContent";
import axios from "axios";


export default function Home() {


  const sections = ["dashboard","transactions","accounts","profile","settings"]
  const [activeSection,setActiveSection] = useState(sections[0])
  const { data: session, status } = useSession();
  const [showProfile, setShowProfile] = useState(false)
  const router = useRouter();
  const [transactions,setTransactions] = useState<any[]>([])
  
  useEffect(()=>{
    const fetchIncome = async()=>{

      const {data} = await axios.get('/api/get-income');

      if(!data) 
        console.log("Error receiving data");

      let incomeData = await data.income
      setTransactions((prev)=>[...prev,...incomeData])

    }

    fetchIncome();
  },[])


useEffect(()=>{
  const fetchExpense = async()=>{

    const {data} = await axios.get('/api/get-expense');

    if(!data) 
      console.log("Error receiving data");

    let expenseData = await data.expense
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
    <div className="">
      <header className="w-full h-20 flex justify-center px-12 items-center relative">
        <div className="flex items-center gap-2 justify-between w-96 h-10 px-4 rounded-3xl shadow-lg shadow-blue-400/40">
          <p className="text-sm cursor-pointer text-black/80" onClick={()=>setActiveSection('transactions')}>Transactions</p>
          <p className="text-sm cursor-pointer text-black/80" onClick={()=>setActiveSection('accounts')}>Accounts</p>
          <p className="text-sm cursor-pointer text-black/80" onClick={()=>setActiveSection('profile')}>Profile</p>
          <div className="relative">
            <p className="text-sm cursor-pointer text-black/80" onClick={() => setShowProfile((prev) => !prev)} >Settings</p>
            {
              showProfile && <div className="absolute top-8 right-0 w-36 bg-white border border-gray-200 rounded-lg shadow-2xl px-2 py-4 gap-4 flex flex-col justify-start items-start z-10">
                <div className="flex items-center gap-2 cursor-pointer hover:bg-slate-200 w-full px-2 py-1 rounded"><span><IoIosInformationCircleOutline color="black" size={20} /></span><p>Profile</p></div>
                <div className="flex items-center gap-2 cursor-pointer hover:bg-slate-200 w-full px-2 py-1 rounded" onClick={logout}><span><IoIosLogOut color="red" size={20} /></span> <p>Logout</p></div>
              </div>
            }
          </div>
        </div>
      </header>
       {
         activeSection === "dashboard" ? <DashboardContent transactions={transactions}/> :(activeSection ==="transactions"?<TransactionsContent transactions={transactions}/>:(activeSection==="accounts"?<AccountsContent/>:<ProfileContent/>))
       }
      
      
    </div>
  );
}