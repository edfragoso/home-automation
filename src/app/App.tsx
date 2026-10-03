import { ThemeProvider } from "./providers/ThemeProvider";
import { GlobalStyles } from "../styles/GlobalStyles";

import { DeviceCard } from "../components/DeviceCard/DeviceCard";

export function App() {
  function handleStateChange(id: string, state: boolean) {
    console.log("Dispositivo:", id);
    console.log("Novo estado:", state ? "ON" : "OFF");
  }

  return (
    <ThemeProvider>
      <GlobalStyles />

      <main
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "24px",
        }}
      >
        <h1>Home Automation</h1>

        <div
          style={{
            marginTop: "24px",
            maxWidth: "350px",
          }}
        >
          <DeviceCard
            id="relay-001"
            name="Luz da Sala"
            icon="💡"
            initialState={false}
            online={true}
            onStateChange={handleStateChange}
          />
        </div>
      </main>
    </ThemeProvider>
  );
}