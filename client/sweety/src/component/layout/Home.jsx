
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { ArrowUpToLine, ArrowDownToLine, Gauge, Hash } from 'lucide-react'
import { useReading } from '../../Hooks/hook';

function Home() {
  const navigate = useNavigate();
  const {Readings, getReadings} = useReading();

  useEffect(() => {
    getReadings();
  }, []);

  const totalReadings = Readings.length;
  const values = Readings.map((item) => Number(item.glucose_value));

  const highest = totalReadings ? Math.max(...values) : 0;
  const lowest = totalReadings ? Math.min(...values) : 0;
  const average = totalReadings ? values.reduce((total, value) => total + value, 0) / totalReadings : 0;

  const getGlucoseStatus = (value) => {
    if(value < 70) return "Low";
    if(value <= 180) return "Normal";
    return "High";
  }

  const getStatusColor = (value) => {
    if(value < 70) return 'text-red-700 bg-red-100';
    if(value <= 180) return 'text-emerald-700 bg-emerald-100';
    return 'text-amber-800 bg-amber-100';
  }

  return (
    <main className='w-full min-h-full flex flex-col overflow-y-auto'>
        <header className='mb-3 shrink-0 flex justify-between items-center gap-3'>
            <div>
                <h1 className='text-lg font-semibold text-[#1E293B]'>Dashboard</h1>
                <p className='text-xs text-[#64748B] mt-1'>Track and monitor your glucose readings.</p>
            </div>
            <button onClick={() => navigate("/add-reading")} className='h-8 px-4 bg-[#0E766E] hover:bg-[#115E59] text-white text-xs font-medium disabled:opacity-60'>
                Add reading
            </button>
        </header>

        <div className='grid mt-5 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 w-full'>
            <div className='bg-white border border-[#E2E8F0] px-4 py-4 shadow-sm'>
                <div className='flex items-center justify-between text-[#64748B]'>
                    <span className='text-xs font-medium'>Highest</span>
                    <ArrowUpToLine size={18} strokeWidth={1.7}/>
                </div>
                <div className='flex items-baseline gap-2 mt-3 mb-3'>
                    <span className='text-2xl font-semibold text-[#1E293B]'>{highest}</span>
                    <span className='text-xs text-[#64748B]'>mg/dL</span>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium ${getStatusColor(highest)}`}>
                    <span className='h-1.5 w-1.5 rounded-full bg-current'/>
                    {totalReadings ? getGlucoseStatus(highest) : "No data"}
                </span>
            </div>

            <div className='bg-white border border-[#E2E8F0] px-4 py-4 shadow-sm'>
                <div className='flex items-center justify-between text-[#64748B]'>
                    <span className='text-xs font-medium'>Lowest</span>
                    <ArrowDownToLine size={18} strokeWidth={1.7}/>
                </div>
                <div className='flex items-baseline gap-2 mt-3 mb-3'>
                    <span className='text-2xl font-semibold text-[#1E293B]'>{lowest}</span>
                    <span className='text-xs text-[#64748B]'>mg/dL</span>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium ${getStatusColor(lowest)}`}>
                    <span className='h-1.5 w-1.5 rounded-full bg-current'/>
                    {totalReadings ? getGlucoseStatus(lowest) : "No data"}
                </span>
            </div>

            <div className='bg-white border border-[#E2E8F0] px-4 py-4 shadow-sm'>
                <div className='flex items-center justify-between text-[#64748B]'>
                    <span className='text-xs font-medium'>Average</span>
                    <Gauge size={18} strokeWidth={1.7}/>
                </div>
                <div className='flex items-baseline gap-2 mt-3 mb-3'>
                    <span className='text-2xl font-semibold text-[#1E293B]'>{average.toFixed(1)}</span>
                    <span className='text-xs text-[#64748B]'>mg/dL</span>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium ${getStatusColor(average)}`}>
                    <span className='h-1.5 w-1.5 rounded-full bg-current'/>
                    {totalReadings ? getGlucoseStatus(average) : "No data"}
                </span>
            </div>

            <div className='bg-white border border-[#E2E8F0] px-4 py-4 shadow-sm'>
                <div className='flex items-center justify-between text-[#64748B]'>
                    <span className='text-xs font-medium'>Total readings</span>
                    <Hash size={18} strokeWidth={1.7}/>
                </div>
                <div className='mt-3 mb-3 text-2xl font-semibold text-[#1E293B]'>{totalReadings}</div>
                <p className='text-xs text-[#64748B]'>Recorded measurements</p>
            </div>
        </div>
    </main>
  )
}

export default Home
