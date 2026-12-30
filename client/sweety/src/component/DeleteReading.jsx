
import React, { useState } from 'react'
import { useReading } from '../Hooks/hook';

export default function DeleteReading({item, onClose}) {
  const {deleteReading} = useReading();
  const [Loading, setLoading] = useState(false);
  const handleClick = async() => {
    try {
      setLoading(true);
      await deleteReading(item.id);
    } finally {
        setLoading(false);
    }
    alert("Reading Deleted Successfully");
    onClose();
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    })
  }

  const formatTimeSlot = (slot) => {
    if(slot === "morning") {
      return "Morning";
    } else if(slot === "after-lunch") {
      return "After Lunch";
    } else if(slot === "after-breakfast") {
      return "After Breakfast";
    } else if(slot === "after-dinner") {
      return "After Dinner";
    } else {
      return slot;
    }
  }

  if(!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-reading-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[500px] bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2
          id="delete-reading-title"
          className="text-lg font-semibold text-[#1E293B]"
        >
          Delete this reading?
        </h2>

        <p className="mt-2 text-xs text-[#64748B]">
          {item.glucose_value} mg/dL, {formatTimeSlot(item.reading_slot)}, {formatDate(item.reading_date)}. This cannot be undone.
        </p>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="h-8 border border-[#CBD5E1] bg-white px-4 text-xs font-medium text-[#1E293B] hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleClick}
            className="h-8 bg-red-600 px-4 text-xs font-medium text-white hover:bg-red-700"
          >
            {!Loading ? "Delete reading" : "Deleting..."}
          </button>
        </div>
      </div>
    </div>
  )
}
