import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import { StudentProvider } from "./StudentContext"
import { ThemeProvider } from "./ThemeContext"

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <ThemeProvider>
            <StudentProvider>
                <App />
            </StudentProvider>
        </ThemeProvider>
    </StrictMode>
)
