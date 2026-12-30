
import React from 'react'
import { useReading } from '../Hooks/hook';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function GlucoseChart() {
  const {Readings} = useReading();

  const chartData = [...Readings]
    .sort((a, b) => new Date(a.reading_date) - new Date(b.reading_date))
    .map((item) => ({
      date: new Date(item.reading_date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short"
      }),
      glucose: Number(item.glucose_value)
    }));

  return (
    <div className='bg-white border border-[#E2E8F0] p-4 shadow-sm w-full'>
        <div className='mb-4'>
            <h2 className='text-sm font-semibold text-[#1E293B]'>Glucose Overview</h2>
            <p className='text-xs text-[#64748B] mt-1'>Your glucose reading trends</p>
        </div>

        {chartData.length === 0 ? (
            <div className='h-[250px] flex items-center justify-center text-xs text-[#64748B]'>
                No readings available yet.
            </div>
        ) : (
            <div className='w-full h-[250px]'>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{top: 10, right: 10, left: -20, bottom: 0}}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0"/>
                        <XAxis dataKey="date" tick={{fontSize: 11, fill: "#64748B"}}/>
                        <YAxis domain={['auto', 'auto']} tick={{fontSize: 11, fill: "#64748B"}}/>
                        <Tooltip/>
                        <Line type="monotone" dataKey="glucose" stroke="#0E766E" strokeWidth={2} dot={{r: 3}} activeDot={{r: 5}}/>
                    </LineChart>
                </ResponsiveContainer>
            </div>
        )}
    </div>
  )
}

export default GlucoseChart
