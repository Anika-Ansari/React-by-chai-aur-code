// import { createContext, useContext } from "react";

// export const ThemeContext = createContext({
//     themeMode: "light",
//     darkTheme: () => {},
//     lightTheme: () => {},
// })

// export const ThemeProvider = ThemeContext.Provider

// export default function useTheme(){
//     return useContext (ThemeContext)
// }

import  { createContext, useContext, useState, useEffect } from 'react'
import React from 'react'
const ThemeContext = createContext()

export const ThemeProvider = ({ children }) => {
    const [themeMode, setThemeMode] = useState("light")

    const lightTheme = () => setThemeMode("light")
    const darkTheme = () => setThemeMode("dark")

    useEffect(() => {
        document.documentElement.classList.remove("light", "dark")
        document.documentElement.classList.add(themeMode)
    }, [themeMode])

    return (
        <ThemeContext.Provider value={{ themeMode, lightTheme, darkTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

export default function useTheme() {
    return useContext(ThemeContext)
}
