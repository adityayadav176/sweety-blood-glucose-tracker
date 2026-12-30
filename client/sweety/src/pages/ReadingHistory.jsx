import React, { useEffect, useState } from 'react'
import {useReading} from "../Hooks/hook"
import { useNavigate } from 'react-router';
import { Pencil, Trash2, Plus, Activity } from 'lucide-react';
import DeleteReading from '../component/DeleteReading';
import UpdateReading from '../component/UpdateReading';

function ReadingHistory() {
  const {Readings, getReadings} = useReading();
  const navigate = useNavigate();
  const [OpenDeleteModal, setOpenDeleteModal] = useState(false);
  const [OpenUpdateModal, setOpenUpdateModal] = useState(false);
  const [SelectedReading, setSelectedReading] = useState(null);

  const statusColor = (status) => {
    if (status === "Normal") return "text-emerald-700 bg-emerald-50 border-emerald-200";
    else if (status === "Low") return "text-red-700 bg-red-50 border-red-200";
    else return "text-amber-700 bg-amber-50 border-amber-200";
  };

  const formatTimeSlot = (item) => {
    if(item === "morning") return "Morning";
    else if(item === "after-lunch") return "After Lunch";
    else if(item === "after-breakfast") return "After Breakfast";
    else if(item === "after-dinner") return "After Dinner";
    else return item;
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    })
  }

  const status = (value) => {
    value = Number(value);
    if(value < 70) return "Low";
    else if(value <= 180) return "Normal";
    else return "High";
  }

  useEffect(() => {
    getReadings();
  }, [])

  return (
    <>
      <main className='w-full min-h-full flex flex-col overflow-y-auto px-1 sm:px-2'>
        <header className='mb-4 shrink-0 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3'>
          <div>
            <h1 className='text-lg font-semibold tracking-tight text-[#1E293B]'>Reading History</h1>
            <p className='text-[11px] sm:text-xs text-[#64748B] mt-1'>Review and manage your recorded glucose readings.</p>
          </div>
          <button onClick={() => navigate("/add-reading")} className='h-8 px-3.5 bg-[#0E766E] hover:bg-[#115E59] text-white text-xs font-medium flex items-center justify-center gap-2 transition-colors w-fit'>
            <Plus size={14}/> Add reading
          </button>
        </header>

        <section className='w-full border border-[#E2E8F0] bg-white shadow-sm overflow-hidden'>
          <div className='px-3 sm:px-4 py-3 border-b border-[#E2E8F0] flex justify-between items-center gap-2'>
            <div className='flex items-center gap-2'>
              <Activity size={15} className='text-[#0E766E]'/>
              <h2 className='text-xs font-semibold text-[#334155]'>All Readings</h2>
            </div>
            <span className='text-[10px] font-medium text-[#64748B] bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-1'>
              {Readings?.length || 0} records
            </span>
          </div>

          <div className='w-full overflow-x-auto'>
            <table className='w-full min-w-[620px] text-left'>
              <thead className='bg-[#F8FAFC] border-b border-[#E2E8F0]'>
                <tr>
                  <th className='px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748B]'>Date</th>
                  <th className='px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748B]'>Time Slot</th>
                  <th className='px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748B]'>Glucose Value</th>
                  <th className='px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748B]'>Status</th>
                  <th className='px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748B] text-center'>Actions</th>
                </tr>
              </thead>

              <tbody className='divide-y divide-[#F1F5F9]'>
                {Readings && Readings.length > 0 ? Readings.map((item) => {
                  const readingStatus = status(item.glucose_value);
                  return (
                    <tr key={item.id} className='group hover:bg-[#F8FAFC] transition-colors duration-150'>
                      <td className='px-4 py-3.5 whitespace-nowrap text-xs font-medium text-[#334155] tabular-nums'>{formatDate(item.reading_date)}</td>
                      <td className='px-4 py-3.5 whitespace-nowrap text-xs text-[#475569]'>{formatTimeSlot(item.reading_slot)}</td>
                      <td className='px-4 py-3.5 whitespace-nowrap'>
                        <span className='text-sm font-semibold text-[#1E293B] tabular-nums'>{item.glucose_value}</span>
                        <span className='text-[10px] text-[#94A3B8] ml-1.5'>mg/dL</span>
                      </td>
                      <td className='px-4 py-3.5'>
                        <span className={`${statusColor(readingStatus)} border px-2.5 py-1 text-[10px] font-semibold tracking-wide inline-block`}>
                          {readingStatus}
                        </span>
                      </td>
                      <td className='px-4 py-3.5'>
                        <div className='flex items-center justify-center gap-1.5'>
                          <button title='Edit reading' onClick={() => {
                            setSelectedReading(item);
                            setOpenUpdateModal(true);
                          }} className='h-7 w-7 border border-transparent hover:border-emerald-200 hover:bg-emerald-50 text-[#64748B] hover:text-[#0E766E] flex items-center justify-center transition-all'>
                            <Pencil size={13}/>
                          </button>
                          <button title='Delete reading' onClick={() => {
                            setSelectedReading(item);
                            setOpenDeleteModal(true);
                          }} className='h-7 w-7 border border-transparent hover:border-red-200 hover:bg-red-50 text-[#64748B] hover:text-red-600 flex items-center justify-center transition-all'>
                            <Trash2 size={13}/>
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                }) : (
                  <tr>
                    <td colSpan="5" className='px-4 py-12 text-center'>
                      <div className='flex flex-col items-center gap-2'>
                        <Activity size={22} className='text-[#94A3B8]'/>
                        <p className='text-xs font-medium text-[#475569]'>No readings found</p>
                        <p className='text-[11px] text-[#94A3B8]'>Add your first glucose reading to see it here.</p>
                        <button onClick={() => navigate("/add-reading")} className='mt-2 text-[11px] font-semibold text-[#0E766E] hover:text-[#115E59]'>
                          + Add your first reading
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className='px-4 py-2.5 bg-[#FCFDFE] border-t border-[#E2E8F0]'>
            <p className='text-[10px] text-[#94A3B8]'>All glucose values are displayed in mg/dL.</p>
          </div>
        </section>

        {OpenDeleteModal && (
          <DeleteReading item={SelectedReading} onClose={() => {
            setOpenDeleteModal(false);
            setSelectedReading(null);
          }}/>
        )}

        {OpenUpdateModal && (
          <UpdateReading item={SelectedReading} onClose={() => {
            setOpenUpdateModal(false);
            setSelectedReading(null);
          }}/>
        )}
      </main>
    </>
  )
}

export default ReadingHistory