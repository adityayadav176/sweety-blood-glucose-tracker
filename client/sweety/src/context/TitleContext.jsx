
import React, { createContext, useEffect, useState, useContext } from "react";
import { useLocation } from "react-router";

export const TitleContext = createContext();

export const TitleProvider = ({ children }) => {
    const location = useLocation();
    const [title, setTitle] = useState("Dashboard");

    useEffect(() => {
        const titleMap = {
            "/": "Dashboard",
            "/login": "Login",
            "/signup": "Sign Up",
            "/profile": "Profile",
            "/reports": "Reports",
            "/history": "Reading History",
            "/add-reading": "Add Reading",
            "/settings": "Settings",
            "/delete": "Delete Reading"
        };

        const pageTitle = titleMap[location.pathname] || "Page Not Found";

        setTitle(pageTitle);
        document.title = `${pageTitle} - Sweety`;
    }, [location.pathname]);

    return (
        <TitleContext.Provider value={{ title, setTitle }}>
            {children}
        </TitleContext.Provider>
    );
};
