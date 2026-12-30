import { createContext, useState } from "react";
import api from "../Api";

export const ReportContext = createContext();

export const ReportProvider = ({children}) => {
    const [DailyReports, setDailyReports] = useState([]);
    const [MonthlyReports, setMonthlyReports] = useState([]);
    const [MonthToDateReport, setMonthToDateReports] = useState([])
    const getDailyReportFn = async(date) => {
        try {
            const response = await api.get(`/report/daily?date=${date}`);
            setDailyReports(response.data.data);
        } catch (error) {
            console.log(error.message);
        }
    }

    const monthlyReportsFn = async() => {
        try {
            const response = await api.get("/report/monthly");
            setMonthlyReports(response.data.data);
        } catch (error) {
            console.log(error.message);
        }
    }

    const MonthToDateReportsFn = async(date) => {
        try {
            const response = await api.get(`/report/month-to-date?date=${date}`);
            setMonthToDateReports(response.data.data);
        } catch (error) {
            console.log(error.message);
        }
    }
    return (
        <ReportContext.Provider value={{getDailyReportFn, monthlyReportsFn, MonthToDateReportsFn, MonthToDateReport, DailyReports, MonthlyReports}}>
            {children}
        </ReportContext.Provider>
    )
}