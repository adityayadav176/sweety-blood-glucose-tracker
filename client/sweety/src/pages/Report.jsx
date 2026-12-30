import { ArrowDownToLine, ArrowUpToLine, Gauge, Hash } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { useReport } from '../Hooks/hook';

function Report() {
    const tabs = ["Daily", "Month to date", "Previous month"];
    const [activeTab, setActiveTab] = useState("Daily");
    const [ReportDate, setReportDate] = useState(new Date().toLocaleDateString('en-CA'));
    const [IsLoading, setIsLoading] = useState(false);

    const {MonthToDateReport, MonthlyReports, DailyReports, getDailyReportFn, monthlyReportsFn, MonthToDateReportsFn} = useReport();

    const todayDate = new Date().toLocaleDateString('en-CA');

    const TimeSlotLabels = {
        morning: "Morning / Fasting",
        "after-breakfast": "After Breakfast",
        "after-lunch": "After Lunch",
        "after-dinner": "After Dinner"
    };

    const getGlucoseStatus = (value) => {
        if (value < 70) return "Low";
        if (value <= 180) return "Normal";
        return "High";
    };

    const formatDate = (date) => {
        if (!date) return '-';

        return new Date(date).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    const getPreviousMonth = () => {
        const date = new Date();
        date.setDate(1);
        date.setMonth(date.getMonth() - 1);

        return date.toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric'
        });
    };

    const getCurrentMonth = () => {
        return new Date(ReportDate).toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric'
        });
    };

    const getReportData = () => {
        if (activeTab === "Daily") return DailyReports || {};
        if (activeTab === "Month to date") return MonthToDateReport || {};
        return MonthlyReports || {};
    };

    const ReportData = getReportData();

    const highest = Number(
        ReportData?.highest ?? ReportData?.highest_reading ?? 0
    );

    const lowest = Number(
        ReportData?.lowest ?? ReportData?.lowest_reading ?? 0
    );

    const average = Number(
        ReportData?.average ?? ReportData?.monthly_average ?? 0
    );

    const totalReadings = Number(
        ReportData?.total_readings ?? 0
    );

    const Readings = Array.isArray(ReportData?.readings)
        ? ReportData.readings
        : [];

    const isEmpty = ReportData?.empty === true || totalReadings === 0;

    const getReportTitle = () => {
        if (activeTab === "Daily") return "Daily Report";
        if (activeTab === "Month to date") return "Month to Date Report";
        return "Previous Month Report";
    };

    const getReportSubtitle = () => {
        if (activeTab === "Daily") return formatDate(ReportDate);
        if (activeTab === "Month to date") return `1 ${getCurrentMonth()} – ${formatDate(ReportDate)}`;
        return getPreviousMonth();
    };

    const fetchReport = async () => {
        try {
            setIsLoading(true);

            if (activeTab === "Daily") {
                await getDailyReportFn(ReportDate);
            } else if (activeTab === "Month to date") {
                await MonthToDateReportsFn(ReportDate);
            } else {
                await monthlyReportsFn();
            }
        } catch (error) {
            console.log(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchReport();
    }, [activeTab, ReportDate]);

    return (
        <main className='min-h-full w-full flex flex-col overflow-y-auto'>
            <header className='mb-3 shrink-0'>
                <h1 className='text-lg font-semibold text-[#1E293B]'>Reports</h1>
                <p className='text-xs text-[#64748B] mt-1'>Summary statistics and individual readings for a day or a month.</p>
            </header>

            <div className='flex gap-1 w-full md:w-[35vw] p-1 bg-white border border-[#E2E8F0] shadow-sm'>
                {tabs.map((tab) => (
                    <button
                        type='button'
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 h-8 px-3 text-xs font-medium transition-colors ${
                            activeTab === tab
                                ? 'bg-[#0E766E] text-white'
                                : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#1E293B]'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className='w-full flex mt-5 flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-white border border-[#E2E8F0] shadow-sm'>
                <div className='flex flex-col gap-1'>
                    <h1 className='text-sm font-semibold text-[#1E293B]'>{getReportTitle()}</h1>
                    <p className='text-xs text-[#64748B]'>{getReportSubtitle()}</p>
                </div>

                {activeTab !== "Previous month" && (
                    <div className='flex items-center gap-3'>
                        <label className='text-xs font-medium text-[#334155]'>Report date</label>
                        <input
                            type='date'
                            value={ReportDate}
                            max={todayDate}
                            onChange={(e) => setReportDate(e.target.value)}
                            className='h-9 px-3 border border-[#E2E8F0] text-xs text-[#334155] bg-white outline-none focus:border-[#0E766E]'
                        />
                    </div>
                )}
            </div>

            {IsLoading ? (
                <div className='w-full mt-5 p-10 bg-white border border-[#E2E8F0] shadow-sm flex flex-col items-center justify-center'>
                    <div className='w-6 h-6 border-2 border-[#E2E8F0] border-t-[#0E766E] rounded-full animate-spin'></div>
                    <p className='text-xs text-[#64748B] mt-3'>Loading report...</p>
                </div>
            ) : isEmpty ? (
                <div className='w-full mt-5 p-10 bg-white border border-[#E2E8F0] shadow-sm flex flex-col items-center justify-center'>
                    <div className='w-10 h-10 flex items-center justify-center bg-[#F1F5F9] text-[#64748B]'>
                        <Gauge size={20} strokeWidth={1.7}/>
                    </div>
                    <h2 className='text-sm font-semibold text-[#1E293B] mt-3'>No readings found</h2>
                    <p className='text-xs text-[#64748B] mt-1 text-center'>
                        There are no glucose readings available for this report period.
                    </p>
                </div>
            ) : (
                <>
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
                            <span className='inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium text-amber-800 bg-amber-100'>
                                <span className='h-1.5 w-1.5 rounded-full bg-amber-700'/>
                                {getGlucoseStatus(highest)}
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
                            <span className='inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium text-red-700 bg-red-100'>
                                <span className='h-1.5 w-1.5 rounded-full bg-red-700'/>
                                {getGlucoseStatus(lowest)}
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
                            <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium ${
                                getGlucoseStatus(average) === "Low"
                                    ? 'text-red-700 bg-red-100'
                                    : getGlucoseStatus(average) === "Normal"
                                    ? 'text-emerald-700 bg-emerald-100'
                                    : 'text-amber-800 bg-amber-100'
                            }`}>
                                <span className='h-1.5 w-1.5 rounded-full bg-current'/>
                                {getGlucoseStatus(average)}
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

                    <div className='w-full mt-5 overflow-hidden border border-[#E2E8F0] bg-white shadow-sm'>
                        <div className='border-b border-[#E2E8F0] px-4 py-3'>
                            <h2 className='text-sm font-semibold text-[#1E293B]'>Individual readings</h2>
                            <p className='mt-1 text-xs text-[#64748B]'>{getReportSubtitle()}</p>
                        </div>

                        {Readings.length > 0 ? (
                            <div className='overflow-x-auto'>
                                <table className='w-full border-collapse text-left'>
                                    <thead>
                                        <tr className='border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-medium text-[#64748B]'>
                                            <th className='px-4 py-3 font-medium'>Date</th>
                                            <th className='px-4 py-3 font-medium'>Time slot</th>
                                            <th className='px-4 py-3 text-right font-medium'>Glucose</th>
                                            <th className='px-4 py-3 font-medium'>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className='divide-y divide-[#E2E8F0] text-xs'>
                                        {Readings.map((item, index) => {
                                            const value = Number(item.reading ?? item.glucose_value);
                                            const status = getGlucoseStatus(value);

                                            return (
                                                <tr key={item.id || index} className='transition-colors hover:bg-[#F8FAFC]'>
                                                    <td className='whitespace-nowrap px-4 py-3 text-[#334155]'>
                                                        {formatDate(item.reading_date || item.date || ReportDate)}
                                                    </td>
                                                    <td className='whitespace-nowrap px-4 py-3 text-[#334155]'>
                                                        {TimeSlotLabels[item.slot || item.reading_slot] || item.slot || item.reading_slot || '-'}
                                                    </td>
                                                    <td className='whitespace-nowrap px-4 py-3 text-right'>
                                                        <span className='font-semibold text-[#1E293B]'>{value}</span>
                                                        <span className='ml-1 text-[11px] text-[#64748B]'>mg/dL</span>
                                                    </td>
                                                    <td className='whitespace-nowrap px-4 py-3'>
                                                        <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium ${
                                                            status === "Low"
                                                                ? 'bg-red-100 text-red-700'
                                                                : status === "Normal"
                                                                ? 'bg-emerald-100 text-emerald-700'
                                                                : 'bg-amber-100 text-amber-800'
                                                        }`}>
                                                            <span className='h-1.5 w-1.5 rounded-full bg-current'/>
                                                            {status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className='p-8 text-center'>
                                <p className='text-xs text-[#64748B]'>No individual readings available for this period.</p>
                            </div>
                        )}
                    </div>
                </>
            )}
    </main>
  )
}

export default Report