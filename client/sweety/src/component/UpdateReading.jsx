
import React, { useState } from 'react'
import { CalendarDays, X, LoaderCircle } from 'lucide-react'
import { useReading } from '../Hooks/hook';

function UpdateReading({item, onClose}) {
  const {UpdateReading: UpdateReadingFn} = useReading();
  const todayDate = new Date().toLocaleDateString("en-CA");
  const [SelectedDate, setSelectedDate] = useState(new Date(item.reading_date).toLocaleDateString("en-CA"));
  const [GlucoseValue, setGlucoseValue] = useState(String(item.glucose_value));
  const [GlucoseTimeSlot, setGlucoseTimeSlot] = useState(item.reading_slot);
  const [Error, setError] = useState("");
  const [Loading, setLoading] = useState(false);

  const handleDateChange = (e) => {
      setSelectedDate(e.target.value);
      setError("");
  }

  const handleCancel = () => {
    if(Loading) return;
    onClose();
  }

  const handleClick = async() => {
    setError("");

    if(!SelectedDate || GlucoseValue === "" || !GlucoseTimeSlot) {
       setError("All fields are required");
        return;
    }

    if(!Number.isInteger(Number(GlucoseValue)) || Number(GlucoseValue) < 40 || Number(GlucoseValue) > 600) {
      setError("Glucose value must be a whole number between 40 and 600");
      return;
    }

    if(SelectedDate > todayDate) {
      setError("Future dates are not allowed");
      return;
    }

    try {
      setLoading(true);
      await UpdateReadingFn({
        id: item.id,
        glucose_value: Number(GlucoseValue),
        reading_date: SelectedDate,
        reading_slot: GlucoseTimeSlot
      });

      alert("Reading updated successfully!");
      onClose();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to update reading");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4'>
        <section className='bg-white border border-[#E2E8F0] shadow-sm w-full max-w-[550px] min-w-0'>
            <div className='h-11 flex items-center justify-between px-4 border-b border-[#E2E8F0]'>
                <h2 className='text-sm font-semibold text-[#1E293B]'>Update reading</h2>
                <button disabled={Loading} onClick={handleCancel} className='text-[#64748B] hover:text-[#1E293B] disabled:cursor-not-allowed'>
                    <X size={18}/>
                </button>
            </div>

            <div className='p-3 sm:p-4'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    <div>
                        <label className='block text-xs font-medium text-[#1E293B] mb-1.5'>Date</label>
                        <div className='relative'>
                            <CalendarDays size={16} className='absolute left-3 top-2.5 text-[#64748B]'/>
                            <input value={SelectedDate} max={todayDate} onChange={handleDateChange} type='date' className='w-full h-9 pl-9 pr-2 border border-[#CBD5E1] text-xs text-[#334155] bg-white outline-none focus:border-[#0E766E]'/>
                        </div>
                    </div>

                    <div>
                        <label className='block text-xs font-medium text-[#1E293B] mb-1.5'>Glucose value</label>
                        <div className='relative'>
                            <input value={GlucoseValue} onChange={(e) => setGlucoseValue(e.target.value)} min={40} max={600} step={1} type='number' placeholder='e.g. 110' className='w-full h-9 px-3 pr-14 border border-[#CBD5E1] text-xs text-[#334155] placeholder:text-[#94A3B8] bg-white outline-none focus:border-[#0E766E]'/>
                            <span className='absolute right-3 top-2.5 text-[11px] text-[#64748B]'>mg/dL</span>
                        </div>
                        <p className='text-[11px] text-[#64748B] mt-1.5'>Whole number between 40 and 600.</p>
                    </div>
                </div>

                {Error && <p className='text-xs text-red-600 mt-3'>{Error}</p>}

                <div className='mt-5'>
                    <label className='block text-xs font-medium text-[#1E293B] mb-2'>Time slot</label>
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
                        <label className='h-[50px] flex items-center gap-2.5 px-3 border border-[#E2E8F0] cursor-pointer'>
                            <input type='radio' name='timeSlot' value='morning' checked={GlucoseTimeSlot === "morning"} onChange={(e) => setGlucoseTimeSlot(e.target.value)} className='w-4 h-4 accent-[#0E766E]'/>
                            <div>
                                <p className='text-xs font-medium text-[#1E293B]'>Morning / Fasting</p>
                                <p className='text-[11px] text-[#64748B]'>Before the first meal</p>
                            </div>
                        </label>

                        <label className='h-[50px] flex items-center gap-2.5 px-3 border border-[#E2E8F0] cursor-pointer'>
                            <input type='radio' name='timeSlot' value='after-breakfast' checked={GlucoseTimeSlot === "after-breakfast"} onChange={(e) => setGlucoseTimeSlot(e.target.value)} className='w-4 h-4 accent-[#0E766E]'/>
                            <div>
                                <p className='text-xs font-medium text-[#1E293B]'>After Breakfast</p>
                                <p className='text-[11px] text-[#64748B]'>About 2 hours after</p>
                            </div>
                        </label>

                        <label className='h-[50px] flex items-center gap-2.5 px-3 border border-[#E2E8F0] cursor-pointer'>
                            <input type='radio' name='timeSlot' value='after-lunch' checked={GlucoseTimeSlot === "after-lunch"} onChange={(e) => setGlucoseTimeSlot(e.target.value)} className='w-4 h-4 accent-[#0E766E]'/>
                            <div>
                                <p className='text-xs font-medium text-[#1E293B]'>After Lunch</p>
                                <p className='text-[11px] text-[#64748B]'>About 2 hours after</p>
                            </div>
                        </label>

                        <label className='h-[50px] flex items-center gap-2.5 px-3 border border-[#E2E8F0] cursor-pointer'>
                            <input type='radio' name='timeSlot' value='after-dinner' checked={GlucoseTimeSlot === "after-dinner"} onChange={(e) => setGlucoseTimeSlot(e.target.value)} className='w-4 h-4 accent-[#0E766E]'/>
                            <div>
                                <p className='text-xs font-medium text-[#1E293B]'>After Dinner</p>
                                <p className='text-[11px] text-[#64748B]'>About 2 hours after</p>
                            </div>
                        </label>
                    </div>
                </div>

                <div className='flex justify-end gap-2 mt-4 pt-3 border-t border-[#E2E8F0]'>
                    <button disabled={Loading} onClick={handleCancel} className='h-8 px-3 border border-[#CBD5E1] text-xs font-medium text-[#334155] bg-white disabled:opacity-50'>Cancel</button>
                    <button disabled={Loading} onClick={handleClick} className='h-8 px-4 flex items-center gap-2 bg-[#0E766E] hover:bg-[#115E59] text-white text-xs font-medium disabled:opacity-60 disabled:cursor-not-allowed'>
                        {Loading ? <><LoaderCircle size={14} className='animate-spin'/> Updating...</> : "Update reading"}
                    </button>
                </div>
            </div>
        </section>
    </div>
  )
}

export default UpdateReading
