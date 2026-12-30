import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { ReadingContext } from "../context/ReadingContext";
import { ReportContext } from "../context/ReportContext";

export const useAuth = () => {
    return useContext(AuthContext);
}

export const useReading = () => {
    return useContext(ReadingContext);
}

export const useReport = () => {
    return useContext(ReportContext);
}