import { createContext, useEffect, useState } from "react"
import type { ReactNode } from "react"
import PropTypes from "prop-types"

export const ThemeContext = createContext({
    theme: "light",
    toggleTheme: () => {}
})

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<"light" | "dark">("light")

    useEffect(() => {
        document.documentElement.dataset.theme = theme
        return () => { delete document.documentElement.dataset.theme }
    }, [theme])

    return (
        <ThemeContext.Provider value={{
            theme,
            toggleTheme: () => setTheme(current => current === "light" ? "dark" : "light")
        }}>
            {children}
        </ThemeContext.Provider>
    )
}

ThemeProvider.propTypes = { children: PropTypes.node }
