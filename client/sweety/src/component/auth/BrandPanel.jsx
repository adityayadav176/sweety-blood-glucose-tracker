import React from 'react'
import {ClipboardList, LineChart, FileBarChart, ShieldCheck} from "lucide-react"
import sweetyLogo from "../../assets/sweetyLogo.png";

function BrandPanel() {
  return (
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
  )
}

export default BrandPanel
