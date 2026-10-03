import { ThemeProvider } from "./providers/ThemeProvider";
import { GlobalStyles } from "../styles/GlobalStyles";

import { DeviceCard } from "../components/DeviceCard/DeviceCard";
import { useRelay } from "../hooks/useRelay";

export function App() {
  const {
    relay,
    loading,
    error,
    setState,
  } = useRelay("relay-001");

  async function handleStateChange(
    _id: string,
    state: boolean
  ) {
    await setState(state ? "on" : "off");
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

        {error && (
          <p
            style={{
              marginTop: "16px",
              color: "red",
            }}
          >
            {error}
          </p>
        )}

        <div
          style={{
            marginTop: "24px",
            maxWidth: "350px",
          }}
        >
          {relay && (
            <DeviceCard
              id={relay.id}
              name={relay.name}
              icon="💡"
              state={relay.state === "on"}
              online={true}
              loading={loading}
              onStateChange={handleStateChange}
            />
          )}
        </div>
      </main>
    </ThemeProvider>
  );
}