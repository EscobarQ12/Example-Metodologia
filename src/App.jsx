import React from "react";
import { ThemeProvider } from "styled-components";
import { defaultTheme } from "./design-system/themes/theme";
import { GlobalStyles } from "./design-system/themes/GlobalStyles";
//import { BadPracticesPage } from "../src/pages/BadPractices/BadPracticesPage";
import { LoginPage } from "../src/pages/LoginPage/Loginpage";

function App() {
  return (
    <ThemeProvider theme={defaultTheme}>
      <GlobalStyles />
      {/* <BadPracticesPage /> */}
      <LoginPage />
    </ThemeProvider>
  );
}

export default App;
