import { createContext } from "react";

export const ReportContext = createContext();

export const ReportProvider = ({children}) => {
    
    return (
        <ReportContext.Provider value={{}}>
            {children}
        </ReportContext.Provider>
    )
}