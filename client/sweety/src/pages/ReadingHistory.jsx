
import React, { useEffect, useState } from 'react'
import {useReading} from "../Hooks/hook"
import { useNavigate } from 'react-router';
import { Pencil, Trash2 } from 'lucide-react';
import DeleteReading from '../component/DeleteReading';
import UpdateReading from '../component/UpdateReading';

function ReadingHistory() {
  const {Readings, getReadings} = useReading();
  const navigate = useNavigate();
  const [OpenDeleteModal, setOpenDeleteModal] = useState(false);
  const [OpenUpdateModal, setOpenUpdateModal] = useState(false);
  const [SelectedReading, setSelectedReading] = useState(null);

  const statusColor = (status) => {
  if (status === "Normal") {
    return "text-emerald-700 bg-emerald-100";
  } else if (status === "Low") {
    return "text-red-700 bg-red-100";
  } else {
    return "text-amber-800 bg-amber-100";
  }
};

const formatTimeSlot = (item) => {
    if(item === "morning") {
      return "Morning";
    } else if(item === "after-lunch") {
      return "After Lunch";
    } else if(item === "after-breakfast") {
      return "After Breakfast";
    } else if(item === "after-dinner") {
      return "After Dinner";
    } else {
      return item;
    }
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
    if(value < 70) {
      return "Low";
    } else if(value <= 180) {
        return "Normal";
    } else {
      return "High";
    }
}

useEffect(() => {
  getReadings();
}, [])

  return (
    <>
    <main className='w-full min-h-full flex flex-col overflow-y-auto'>
            <header className='mb-3 shrink-0 flex justify-between items-center gap-3'>
                <div>
                  <h1 className='text-lg font-semibold text-[#1E293B]'>Reading History</h1>
                <p className='text-xs text-[#64748B] mt-1'>Search, filter and manage every reading you have recorded.</p>
                </div>
                <button onClick={() => navigate("/add-reading")} className='h-8 px-4 bg-[#0E766E] hover:bg-[#115E59] text-white text-xs font-medium disabled:opacity-60'>
                    Add reading
                </button>
            </header>
              <div className='w-full mt-5 border border-[#E2E8F0] bg-white shadow-sm overflow-x-auto'>
  <table className='w-full text-sm text-left'>
    <thead className='bg-[#F8FAFC] border-b border-[#E2E8F0]'>
      <tr>
        <th className='px-4 py-3 font-semibold text-[#475569]'>Date</th>
        <th className='px-4 py-3 font-semibold text-[#475569]'>Time Slot</th>
        <th className='px-4 py-3 font-semibold text-[#475569]'>Glucose Value</th>
        <th className='px-4 py-3 font-semibold text-[#475569]'>Status</th>
        <th className='px-4 py-3 font-semibold text-[#475569]'>Actions</th>
      </tr>
    </thead>

    <tbody>
      {Readings && Readings.length > 0 ? Readings.map((item) => {
        const readingStatus = status(item.glucose_value)
        return (
          <tr key={item.id} className='border-b border-[#E2E8F0] hover:bg-slate-50'>
        <td className='px-4 py-3 whitespace-nowrap'>{formatDate(item.reading_date)}</td>
        <td className='px-4 py-3 whitespace-nowrap'>{formatTimeSlot(item.reading_slot)}</td>
        <td className='px-4 py-3 whitespace-nowrap'><span className='font-medium text-slate-700'>{item.glucose_value}</span> mg/dL</td>
        <td className={`px-4 py-3`}>
          <span className={`${statusColor(readingStatus)} py-0.5 px-4 text-[11px] font-medium`}>{readingStatus}</span>
        </td>
        <td className='px-4 py-3 flex gap-3 text-slate-600'>
          <button onClick={() => {
            setSelectedReading(item);
            setOpenUpdateModal(true);
          }} className='h-7 w-7 hover:bg-green-50 flex items-center justify-center hover:text-green-600'>
            <Pencil size={18}/>
          </button>
          <button onClick={() => {
            setSelectedReading(item);
            setOpenDeleteModal(true);
          }} className='h-7 w-7 hover:bg-red-50 flex items-center justify-center hover:text-red-400'>
            <Trash2 size={18}/>
          </button>
        </td>
      </tr>
        )
      }) : (
        <tr>
          <td colSpan="5" className='px-4 py-8 text-center text-xs text-[#64748B]'>
            No readings found. Add your first glucose reading.
          </td>
        </tr>
      )}
    </tbody>
  </table>
</div>
{OpenDeleteModal && (
  <DeleteReading item={SelectedReading} onClose={() => {
    setOpenDeleteModal(false);
    setSelectedReading(null);
  }}/>
)}

{OpenUpdateModal && (
  <UpdateReading item={SelectedReading} onClose={() => {setOpenUpdateModal(false); setSelectedReading(null)}}/>
)}
    </main>
    </>
  )
}

export default ReadingHistory
