import { ThemeProvider } from "./providers/ThemeProvider";
import { GlobalStyles } from "../styles/GlobalStyles";

import { Dashboard } from "../pages/Dashboard/Dashboard";

export function App() {
  return (
    <ThemeProvider>
      <GlobalStyles />

      <Dashboard />
    </ThemeProvider>
  );
}