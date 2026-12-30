
import React from 'react'
import { CalendarDays } from 'lucide-react'

function AddReading() {
  return (
    <main className='h-full w-full overflow-hidden flex flex-col'>

        <header className='mb-3 shrink-0'>
            <h1 className='text-lg font-semibold text-[#1E293B]'>Add Reading</h1>
            <p className='text-xs text-[#64748B] mt-1'>Record a blood glucose measurement for a date and time slot.</p>
        </header>

        <div className='grid grid-cols-1 xl:grid-cols-[2.1fr_1fr] gap-3 flex-1 min-h-0'>

            <section className='bg-white border border-[#E2E8F0] shadow-sm min-h-0'>

                <div className='h-11 flex items-center px-4 border-b border-[#E2E8F0]'>
                    <h2 className='text-sm font-semibold text-[#1E293B]'>Reading details</h2>
                </div>

                <div className='p-4'>

                    <div className='grid grid-cols-2 gap-4'>

                        <div>
                            <label className='block text-xs font-medium text-[#1E293B] mb-1.5'>Date</label>
                            <div className='relative'>
                                <CalendarDays size={16} className='absolute left-3 top-2.5 text-[#64748B]'/>
                                <input type='date' defaultValue='2026-12-30' className='w-full h-9 pl-9 pr-2 border border-[#CBD5E1] text-xs text-[#334155] bg-white outline-none focus:border-[#0E766E]'/>
                            </div>
                        </div>

                        <div>
                            <label className='block text-xs font-medium text-[#1E293B] mb-1.5'>Glucose value</label>
                            <div className='relative'>
                                <input type='number' placeholder='e.g. 110' className='w-full h-9 px-3 pr-14 border border-[#CBD5E1] text-xs text-[#334155] placeholder:text-[#94A3B8] bg-white outline-none focus:border-[#0E766E]'/>
                                <span className='absolute right-3 top-2.5 text-[11px] text-[#64748B]'>mg/dL</span>
                            </div>
                            <p className='text-[11px] text-[#64748B] mt-1.5'>Whole number between 20 and 600.</p>
                        </div>

                    </div>

                    
<div className='mt-5'>
    <label className='block text-xs font-medium text-[#1E293B] mb-2'>Time slot</label>

    <div className='grid grid-cols-2 gap-2'>

        <label className='h-[50px] flex items-center gap-2.5 px-3 border border-[#E2E8F0] cursor-pointer'>
            <input type='radio' name='timeSlot' value='morning' className='w-4 h-4 accent-[#0E766E]'/>
            <div>
                <p className='text-xs font-medium text-[#1E293B]'>Morning / Fasting</p>
                <p className='text-[11px] text-[#64748B]'>Before the first meal</p>
            </div>
        </label>

        <label className='h-[50px] flex items-center gap-2.5 px-3 border border-[#E2E8F0] cursor-pointer'>
            <input type='radio' name='timeSlot' value='breakfast' className='w-4 h-4 accent-[#0E766E]'/>
            <div>
                <p className='text-xs font-medium text-[#1E293B]'>After Breakfast</p>
                <p className='text-[11px] text-[#64748B]'>About 2 hours after</p>
            </div>
        </label>

        <label className='h-[50px] flex items-center gap-2.5 px-3 border border-[#E2E8F0] cursor-pointer'>
            <input type='radio' name='timeSlot' value='lunch' className='w-4 h-4 accent-[#0E766E]'/>
            <div>
                <p className='text-xs font-medium text-[#1E293B]'>After Lunch</p>
                <p className='text-[11px] text-[#64748B]'>About 2 hours after</p>
            </div>
        </label>

        <label className='h-[50px] flex items-center gap-2.5 px-3 border border-[#E2E8F0] cursor-pointer'>
            <input type='radio' name='timeSlot' value='dinner' className='w-4 h-4 accent-[#0E766E]'/>
            <div>
                <p className='text-xs font-medium text-[#1E293B]'>After Dinner</p>
                <p className='text-[11px] text-[#64748B]'>About 2 hours after</p>
            </div>
        </label>

    </div>
</div>


                    <div className='flex justify-end gap-2 mt-4 pt-3 border-t border-[#E2E8F0]'>
                        <button className='h-8 px-3 border border-[#CBD5E1] text-xs font-medium text-[#334155] bg-white'>Cancel</button>
                        <button className='h-8 px-4 bg-[#0E766E] hover:bg-[#115E59] text-white text-xs font-medium'>Save reading</button>
                    </div>

                </div>
            </section>

            <div className='flex flex-col gap-3 min-h-0'>

                <section className='bg-white border border-[#E2E8F0] shadow-sm shrink-0'>

                    <div className='px-3 py-2.5 border-b border-[#E2E8F0]'>
                        <h2 className='text-xs font-semibold text-[#1E293B]'>Entries on 30 Dec 2026</h2>
                        <p className='text-[11px] text-[#64748B] mt-0.5'>Readings already recorded for this date</p>
                    </div>

                    <div className='h-[39px] flex items-center justify-between px-3 border-b border-[#E2E8F0]'>
                        <span className='text-xs text-[#334155]'>Morning / Fasting</span>
                        <div className='flex items-center gap-1'>
                            <span className='text-xs font-semibold text-[#1E293B]'>90</span>
                            <span className='text-[10px] text-[#64748B]'>mg/dL</span>
                            <span className='text-[10px] font-medium px-1.5 py-0.5 bg-[#DCFCE7] text-[#166534]'>● Normal</span>
                        </div>
                    </div>

                    <div className='h-[39px] flex items-center justify-between px-3 border-b border-[#E2E8F0]'>
                        <span className='text-xs text-[#334155]'>After Breakfast</span>
                        <div className='flex items-center gap-1'>
                            <span className='text-xs font-semibold text-[#1E293B]'>112</span>
                            <span className='text-[10px] text-[#64748B]'>mg/dL</span>
                            <span className='text-[10px] font-medium px-1.5 py-0.5 bg-[#DCFCE7] text-[#166534]'>● Normal</span>
                        </div>
                    </div>

                    <div className='h-[39px] flex items-center justify-between px-3 border-b border-[#E2E8F0]'>
                        <span className='text-xs text-[#334155]'>After Lunch</span>
                        <div className='flex items-center gap-1'>
                            <span className='text-xs font-semibold text-[#1E293B]'>145</span>
                            <span className='text-[10px] text-[#64748B]'>mg/dL</span>
                            <span className='text-[10px] font-medium px-1.5 py-0.5 bg-[#DCFCE7] text-[#166534]'>● Normal</span>
                        </div>
                    </div>

                    <div className='h-[39px] flex items-center justify-between px-3'>
                        <span className='text-xs text-[#334155]'>After Dinner</span>
                        <div className='flex items-center gap-1'>
                            <span className='text-xs font-semibold text-[#1E293B]'>165</span>
                            <span className='text-[10px] text-[#64748B]'>mg/dL</span>
                            <span className='text-[10px] font-medium px-1.5 py-0.5 bg-[#DCFCE7] text-[#166534]'>● Normal</span>
                        </div>
                    </div>

                </section>

                <section className='bg-white border border-[#E2E8F0] shadow-sm shrink-0'>

                    <div className='px-3 py-2.5 border-b border-[#E2E8F0]'>
                        <h2 className='text-xs font-semibold text-[#1E293B]'>Reference ranges</h2>
                        <p className='text-[11px] text-[#64748B] mt-0.5'>How readings are labelled</p>
                    </div>

                    <div className='h-9 flex items-center justify-between px-3 border-b border-[#E2E8F0]'>
                        <span className='text-[11px] font-medium px-1.5 py-0.5 bg-[#FEE2E2] text-[#B91C1C]'>● Low</span>
                        <span className='text-xs text-[#64748B]'>Below 70 mg/dL</span>
                    </div>

                    <div className='h-9 flex items-center justify-between px-3 border-b border-[#E2E8F0]'>
                        <span className='text-[11px] font-medium px-1.5 py-0.5 bg-[#DCFCE7] text-[#166534]'>● Normal</span>
                        <span className='text-xs text-[#64748B]'>70–180 mg/dL</span>
                    </div>

                    <div className='h-9 flex items-center justify-between px-3'>
                        <span className='text-[11px] font-medium px-1.5 py-0.5 bg-[#FEF3C7] text-[#92400E]'>● High</span>
                        <span className='text-xs text-[#64748B]'>Above 180 mg/dL</span>
                    </div>

                </section>

            </div>
        </div>
    </main>
  )
}

export default AddReading
