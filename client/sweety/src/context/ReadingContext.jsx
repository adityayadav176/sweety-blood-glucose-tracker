import { createContext, useState } from 'react';
import api from './../Api';

export const ReadingContext = createContext();

export const ReadingProvider = ({children}) => {
    const [Readings, setReadings] = useState([])
    const [Reading, setReading] = useState(null);
    const CreateReading = async({glucose_value, reading_date, reading_slot}) => {
        try {
            const response = await api.post("/glucose", {
                glucose_value,
                reading_date,
                reading_slot
            })
            setReading(response.data.data);
            await getReadings();
        } catch (error) {
            console.log(error.message);
        }
    }

    const UpdateReading = async({glucose_value, reading_date, reading_slot, id}) => {
        try {
            const response = await api.patch(`/glucose/${id}`, {
                glucose_value,
                reading_date,
                reading_slot
            });
            setReading(response.data.data);
            await getReadings();
        } catch (error) {
            console.log(error.message);
            throw error;
        }
    }

    const deleteReading = async(id) => {
        try {
            await api.delete(`/glucose/${id}`);
            setReading(null);
            await getReadings();
        } catch (error) {
            console.log(error.message)
        }
    }

    const getReadings = async() => {
        try {
            const response = await api.get("/glucose");
            setReadings(response.data.data);
        } catch (error) {
            console.log(error.message);
        }
    }
    return (
        <ReadingContext.Provider value={{getReadings, deleteReading, UpdateReading, CreateReading, Reading, Readings, setReading, setReadings}}>
            {children}
        </ReadingContext.Provider>
    )
}