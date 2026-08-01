import React from "react";
import "./App.scss";
import Main from "./containers/Main";
import { HelmetProvider } from "react-helmet-async";

function App() {
  return (
    <HelmetProvider>
      <div>
        <Main />
      </div>
    </HelmetProvider>
  );
}

export default App;
