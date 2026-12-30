
import React, { useEffect, useState } from 'react'
import { CalendarDays } from 'lucide-react'
import { useReading, useReport } from '../Hooks/hook';
import { useNavigate } from 'react-router';

function AddReading() {
    const navigate = useNavigate();
    const [GlucoseValue, setGlucoseValue] = useState("");
    const [GlucoseDate, setGlucoseDate] = useState("");
    const [GlucoseTimeSlot, setGlucoseTimeSlot] = useState(null);
    const [Error, setError] = useState("");
    const [IsSubmitting, setIsSubmitting] = useState(false);

    const todayDate = new Date().toLocaleDateString("en-CA");
    const {Readings, CreateReading, getReadings} = useReading();
    const {getDailyReportFn, DailyReports} = useReport();

    const TimeSlotLabels = {
        morning: "Morning (Fasting)",
        "after-breakfast": "After Breakfast",
        "after-lunch": "After Lunch",
        "after-dinner": "After Dinner"
    };

    const getGlucoseStatus = (value) => {
        if (value < 70) return "Low";
        if (value <= 180) return "Normal";
        return "High";
    };

    const getLocalDate = (date) => {
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const selectedDate = GlucoseDate || todayDate;

    const SelectedReadings = Readings?.filter(item =>
        getLocalDate(item.reading_date) === selectedDate
    ) || [];

    const handleClick = async () => {
        setError("");

        const value = Number(GlucoseValue);

        if (!GlucoseValue.trim()) {
            setError("Please enter a glucose value.");
            return;
        }

        if (!Number.isInteger(value) || value < 40 || value > 600) {
            setError("Value must be between 40 and 600 mg/dL.");
            return;
        }

        if (!GlucoseTimeSlot) {
            setError("Please select a reading time slot.");
            return;
        }

        if (selectedDate > todayDate) {
            setError("Date cannot be in the future.");
            return;
        }

        if (SelectedReadings.length >= 4) {
            setError("You can add only 4 readings per day.");
            return;
        }

        const existingReading = SelectedReadings.find(
            item => item.reading_slot === GlucoseTimeSlot
        );

        if (existingReading) {
            setError(`You already have an ${TimeSlotLabels[GlucoseTimeSlot]} reading for this date.`);
            return;
        }

        try {
            setIsSubmitting(true);

            await CreateReading({
                glucose_value: value,
                reading_date: selectedDate,
                reading_slot: GlucoseTimeSlot
            });

            await getReadings();
            await getDailyReportFn(selectedDate);

            alert("Reading added successfully");

            setGlucoseValue("");
            setGlucoseTimeSlot(null);

        } catch (error) {
            setError(error.response?.data?.message || error.message || "Unable to save reading");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCancel = () => {
        setGlucoseValue("");
        setGlucoseDate("");
        setGlucoseTimeSlot(null);
        setError("");
        navigate(-1);
    };

    const handleDateChange = (e) => {
        setGlucoseDate(e.target.value);
        setGlucoseTimeSlot(null);
        setError("");
    };

    useEffect(() => {
        getReadings();
    }, []);

    useEffect(() => {
        getDailyReportFn(selectedDate);
    }, [selectedDate]);

    return (
        <main className='min-h-full w-full flex flex-col overflow-y-auto'>
            <header className='mb-3 shrink-0'>
                <h1 className='text-lg font-semibold text-[#1E293B]'>Add Reading</h1>
                <p className='text-xs text-[#64748B] mt-1'>Record a blood glucose measurement for a date and time slot.</p>
            </header>

            <div className='grid grid-cols-1 xl:grid-cols-[2.1fr_1fr] gap-3 flex-1 min-h-0'>
                <section className='bg-white border border-[#E2E8F0] shadow-sm min-w-0'>
                    <div className='h-11 flex items-center px-4 border-b border-[#E2E8F0]'>
                        <h2 className='text-sm font-semibold text-[#1E293B]'>Reading details</h2>
                    </div>

                    <div className='p-3 sm:p-4'>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <div>
                                <label className='block text-xs font-medium text-[#1E293B] mb-1.5'>Date</label>
                                <div className='relative'>
                                    <CalendarDays size={16} className='absolute left-3 top-2.5 text-[#64748B]'/>
                                    <input value={selectedDate} max={todayDate} onChange={handleDateChange} type='date' className='w-full h-9 pl-9 pr-2 border border-[#CBD5E1] text-xs text-[#334155] bg-white outline-none focus:border-[#0E766E]'/>
                                </div>
                            </div>

                            <div>
                                <label className='block text-xs font-medium text-[#1E293B] mb-1.5'>Glucose value</label>
                                <div className='relative'>
                                    <input value={GlucoseValue} min={40} max={600} step={1} onChange={(e) => setGlucoseValue(e.target.value)} type='number' placeholder='e.g. 110' className='w-full h-9 px-3 pr-14 border border-[#CBD5E1] text-xs text-[#334155] placeholder:text-[#94A3B8] bg-white outline-none focus:border-[#0E766E]'/>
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
                                    <input type='radio' name='timeSlot' value='morning' onChange={(e) => setGlucoseTimeSlot(e.target.value)} checked={GlucoseTimeSlot === "morning"} disabled={SelectedReadings.some(item => item.reading_slot === "morning")} className='w-4 h-4 accent-[#0E766E]'/>
                                    <div>
                                        <p className='text-xs font-medium text-[#1E293B]'>Morning / Fasting</p>
                                        <p className='text-[11px] text-[#64748B]'>Before the first meal</p>
                                    </div>
                                </label>

                                <label className='h-[50px] flex items-center gap-2.5 px-3 border border-[#E2E8F0] cursor-pointer'>
                                    <input type='radio' name='timeSlot' onChange={(e) => setGlucoseTimeSlot(e.target.value)} value='after-breakfast' checked={GlucoseTimeSlot === "after-breakfast"} disabled={SelectedReadings.some(item => item.reading_slot === "after-breakfast")} className='w-4 h-4 accent-[#0E766E]'/>
                                    <div>
                                        <p className='text-xs font-medium text-[#1E293B]'>After Breakfast</p>
                                        <p className='text-[11px] text-[#64748B]'>About 2 hours after</p>
                                    </div>
                                </label>

                                <label className='h-[50px] flex items-center gap-2.5 px-3 border border-[#E2E8F0] cursor-pointer'>
                                    <input type='radio' name='timeSlot' onChange={(e) => setGlucoseTimeSlot(e.target.value)} value='after-lunch' checked={GlucoseTimeSlot === "after-lunch"} disabled={SelectedReadings.some(item => item.reading_slot === "after-lunch")} className='w-4 h-4 accent-[#0E766E]'/>
                                    <div>
                                        <p className='text-xs font-medium text-[#1E293B]'>After Lunch</p>
                                        <p className='text-[11px] text-[#64748B]'>About 2 hours after</p>
                                    </div>
                                </label>

                                <label className='h-[50px] flex items-center gap-2.5 px-3 border border-[#E2E8F0] cursor-pointer'>
                                    <input type='radio' name='timeSlot' onChange={(e) => setGlucoseTimeSlot(e.target.value)} value='after-dinner' checked={GlucoseTimeSlot === "after-dinner"} disabled={SelectedReadings.some(item => item.reading_slot === "after-dinner")} className='w-4 h-4 accent-[#0E766E]'/>
                                    <div>
                                        <p className='text-xs font-medium text-[#1E293B]'>After Dinner</p>
                                        <p className='text-[11px] text-[#64748B]'>About 2 hours after</p>
                                    </div>
                                </label>
                            </div>
                        </div>

                        <div className='flex justify-end gap-2 mt-4 pt-3 border-t border-[#E2E8F0]'>
                            <button onClick={handleCancel} disabled={IsSubmitting} className='h-8 px-3 border border-[#CBD5E1] text-xs font-medium text-[#334155] bg-white'>Cancel</button>
                            <button onClick={handleClick} disabled={IsSubmitting || SelectedReadings.length >= 4} className='h-8 px-4 bg-[#0E766E] hover:bg-[#115E59] text-white text-xs font-medium disabled:opacity-60'>
                                {IsSubmitting ? "Saving..." : "Save reading"}
                            </button>
                        </div>
                    </div>
                </section>

                <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-3 min-w-0 content-start'>
                    <section className='bg-white border border-[#E2E8F0] shadow-sm shrink-0'>
                        <div className='px-3 py-2.5 border-b border-[#E2E8F0]'>
                            <h2 className='text-xs font-semibold text-[#1E293B]'>Entries on {selectedDate}</h2>
                            <p className='text-[11px] text-[#64748B] mt-0.5'>Readings already recorded for this date</p>
                        </div>

                        {SelectedReadings.length > 0 ? (
                            SelectedReadings.map((item) => {
                                const status = getGlucoseStatus(Number(item.glucose_value));

                                return (
                                    <div key={item.id} className='h-[39px] flex items-center justify-between px-3 border-b border-[#E2E8F0]'>
                                        <span className='text-xs font-medium text-[#334155]'>{TimeSlotLabels[item.reading_slot] || item.reading_slot}</span>
                                        <div className='flex items-center gap-1'>
                                            <span className='text-xs font-semibold text-[#1E293B]'>{item.glucose_value}</span>
                                            <span className='text-[10px] text-[#64748B]'>mg/dL</span>
                                            <span className={`text-[10px] font-medium px-1.5 py-0.5 ${
                                                status === "Low"
                                                    ? "bg-[#FEE2E2] text-[#B91C1C]"
                                                    : status === "Normal"
                                                    ? "bg-[#DCFCE7] text-[#166534]"
                                                    : "bg-[#FEF3C7] text-[#92400E]"
                                            }`}>● {status}</span>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <p className='text-xs text-[#64748B] px-3 py-4 text-center'>No readings found for this date.</p>
                        )}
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
