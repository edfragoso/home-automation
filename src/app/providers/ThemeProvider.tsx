import { ThemeProvider as StyledThemeProvider } from "styled-components";
import type { ReactNode } from "react";

import { theme } from "../../styles/theme";

interface Props {
  children: ReactNode;
}

export function ThemeProvider({ children }: Props) {
  return (
    <StyledThemeProvider theme={theme}>
      {children}
    </StyledThemeProvider>
  );
}
