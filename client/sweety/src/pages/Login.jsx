import React, { useState } from 'react'
import sweetyLogo from  '../assets/sweetyLogo.png'
import {ClipboardList, LineChart, FileBarChart, ShieldCheck, Mail, Lock, LockOpen} from "lucide-react";
import {NavLink} from "react-router"
function Login() {
  const [IsPasswordVisible, setIsPasswordVisible] = useState(false);
  return (
    <main className='h-screen min-w-full'sm>
        <div className='flex h-full'>
          <div className='bg-[#1E293C] p-10 w-[45%] hidden md:block text-[#F4F6F6] '>
            <div className='flex gap-2 items-center'>
              <img src={sweetyLogo} alt="" className='h-8 w-8' />
              <div>
                <h2 className='text-sm font-bold'>Sweety</h2>
                <p className='text-xs text-[#64748B]'>Blood Glucose Tracker</p>
              </div>
            </div>
            <div className='mt-25'>
              <h1 className='text-2xl font-bold'>A clear, private record of your blood glucose.</h1>
              <div className='flex gap-2 mt-10'>
                <div className='flex items-center justify-center p-2 bg-[#334155]'>
                  <ClipboardList size={17}/>
                </div>
                <div>
                  <h1 className='text-sm font-bold'>Structured logging</h1>
                  <p className='text-[#64748B] font-medium text-sm'>Record readings by date and time slot: fasting and after each meal.</p>
                </div>
              </div>
              <div className='flex gap-2 mt-10'>
                <div className='flex items-center justify-center p-2 bg-[#334155]'>
                  <LineChart size={17}/>
                </div>
                <div>
                  <h2 className='text-sm'>Trends at a glance</h2>
                  <p className='text-[#64748B] font-medium text-sm'>See daily averages against your normal range over 7, 30 or 90 days.</p>
                </div>
              </div>
              <div className='flex gap-2 mt-10'>
                <div className='flex items-center justify-center p-2 bg-[#334155]'>
                  <FileBarChart size={17}/>
                </div>
                <div>
                  <h2 className='text-sm'>Clear reports</h2>
                  <p className='text-[#64748B] font-medium text-sm'>Daily, month-to-date and previous month summaries, ready to review.</p>
                </div>
              </div>
              <div className='flex gap-2 items-center mt-15'>
                <ShieldCheck size={15}/>
                <p className='text-xs'>Your readings are private and visible only to you.</p>
              </div>
            </div>
          </div>
          <div className='bg-[#F4F6F6] md:p-10 p-2 min-h-full md:pr-30 md:pl-30 md:w-[55%]'>
            <form className='border border-[#b7c1cf] min-h-full p-5 shadow shadow-slate-200 bg-[#FFFFFF]'>
              
              <div className='mb-5'>
                <h1 className='font-medium text-xl'>Log in to Sweety</h1>
              <span className='text-[#334155] text-sm'>Welcome back. Continue to your glucose logbook.</span>
              </div>
              
              <div className='border-b'/>

              <div className='mt-8'>
                <div className='mb-5 mt-5'>
                  <span className='text-slate-900'>Email address</span>
                <div className='relative'>
                    <Mail size={18} className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-500'/>
                    <input className='text-[#64748B] p-2 w-full h-10 border-slate-400 border' placeholder='name@example.com' type="text" />
                </div>

                <span className='text-slate-900'>Password</span>
                <div className='relative'>
                  <input className='text-[#64748B] p-2 w-full h-10 border-slate-400 border' placeholder='name@example' type={IsPasswordVisible ? "text" : "password"} />
                    <button className='cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-slate-500' type="button" onClick={() => setIsPasswordVisible(!IsPasswordVisible)}>
                      {IsPasswordVisible ? <LockOpen size={18}/> : <Lock size={18}/>}
                  </button>
                </div>
                
                </div>

                <button type="button" className="p-2 bg-[#0E766C] w-full h-10 text-white cursor-pointer hover:bg-[#086f65]">Continue with email</button>
                <div className='flex gap-2 items-center m-6'>
                  <Lock  size={15} className='text-[#334155] shrink-0'/>
                  <p className='text-[#334155] text-sm'>Next, you enter your password or a one-time code on a secure page.</p>
                </div>
              </div>
              <div className='border-t flex items-center justify-center pt-8 gap-1 text-sm text-[#334155]'>
                New to Sweety? <a className="text-[#0E766C] font-medium" href="/signup"> Create an account</a>
              </div>
            </form>
          </div>
        </div>
    </main>
  )
}

export default Login
