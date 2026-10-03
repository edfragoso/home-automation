import { ThemeProvider } from "./providers/ThemeProvider";
import { GlobalStyles } from "../styles/GlobalStyles";

export function App() {
  return (
    <ThemeProvider>
      <GlobalStyles />

      <h1>Home Automation</h1>
    </ThemeProvider>
  );
}
