
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { ArrowUpToLine, ArrowDownToLine, Gauge, Hash, Plus, History } from 'lucide-react'
import { useReading } from '../../Hooks/hook';
import GlucoseChart from '../../component/GlucoseChart';

function Home() {
  const navigate = useNavigate();
  const {Readings, getReadings} = useReading();

  useEffect(() => {
    getReadings();
  }, [getReadings]);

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

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }

  const formatTimeSlot = (slot) => {
    const slots = {
      morning: "Morning / Fasting",
      "after-breakfast": "After Breakfast",
      "after-lunch": "After Lunch",
      "after-dinner": "After Dinner"
    }
    return slots[slot] || slot;
  }

  const recentReadings = [...Readings]
    .sort((a, b) => new Date(b.reading_date) - new Date(a.reading_date))
    .slice(0, 5);

  return (
    <main className='w-full min-h-full flex flex-col overflow-y-auto pb-5'>
        <header className='mb-3 shrink-0 flex justify-between items-center gap-3'>
            <div>
                <h1 className='text-lg font-semibold text-[#1E293B]'>Dashboard</h1>
                <p className='text-xs text-[#64748B] mt-1'>Track and monitor your glucose readings.</p>
            </div>
            <button onClick={() => navigate("/add-reading")} className='h-8 px-4 flex items-center gap-2 bg-[#0E766E] hover:bg-[#115E59] text-white text-xs font-medium'>
                <Plus size={14}/> Add reading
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

        <div className='grid grid-cols-1 xl:grid-cols-5 gap-4 mt-5'>
            <div className='xl:col-span-3 min-w-0'>
                <GlucoseChart/>
            </div>

            <div className='xl:col-span-2 bg-white border border-[#E2E8F0] p-4 shadow-sm'>
                <div className='flex justify-between items-center mb-4'>
                    <div>
                        <h2 className='text-sm font-semibold text-[#1E293B]'>Recent readings</h2>
                        <p className='text-xs text-[#64748B] mt-1'>Your latest measurements</p>
                    </div>
                    <button onClick={() => navigate("/history")} className='text-xs font-medium text-[#0E766E] hover:text-[#115E59] flex items-center gap-1'>
                        <History size={14}/> View all
                    </button>
                </div>

                {recentReadings.length === 0 ? (
                    <div className='h-[200px] flex flex-col items-center justify-center text-center'>
                        <p className='text-xs text-[#64748B]'>No readings recorded yet.</p>
                        <button onClick={() => navigate("/add-reading")} className='mt-3 text-xs font-medium text-[#0E766E]'>Add your first reading</button>
                    </div>
                ) : (
                    <div className='overflow-x-auto'>
                        <table className='w-full text-left'>
                            <thead>
                                <tr className='border-b border-[#E2E8F0]'>
                                    <th className='py-2 text-[11px] font-medium text-[#64748B]'>Date</th>
                                    <th className='py-2 text-[11px] font-medium text-[#64748B]'>Time slot</th>
                                    <th className='py-2 text-[11px] font-medium text-[#64748B]'>Value</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentReadings.map((item) => (
                                    <tr key={item.id} className='border-b border-[#F1F5F9] last:border-0'>
                                        <td className='py-3 text-xs text-[#334155] whitespace-nowrap'>{formatDate(item.reading_date)}</td>
                                        <td className='py-3 text-xs text-[#334155]'>{formatTimeSlot(item.reading_slot)}</td>
                                        <td className='py-3 text-xs font-semibold text-[#1E293B] whitespace-nowrap'>{item.glucose_value} mg/dL</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5'>
            <button onClick={() => navigate("/add-reading")} className='bg-white border border-[#E2E8F0] p-4 shadow-sm text-left hover:border-[#0E766E]'>
                <div className='flex items-center gap-2 text-[#0E766E]'>
                    <Plus size={17}/>
                    <h3 className='text-sm font-semibold text-[#1E293B]'>Record a new reading</h3>
                </div>
                <p className='text-xs text-[#64748B] mt-2'>Add your latest glucose measurement.</p>
            </button>

            <button onClick={() => navigate("/reports")} className='bg-white border border-[#E2E8F0] p-4 shadow-sm text-left hover:border-[#0E766E]'>
                <div className='flex items-center gap-2 text-[#0E766E]'>
                    <History size={17}/>
                    <h3 className='text-sm font-semibold text-[#1E293B]'>View reports</h3>
                </div>
                <p className='text-xs text-[#64748B] mt-2'>Review your glucose reports and trends.</p>
            </button>
        </div>
    </main>
  )
}

export default Home
