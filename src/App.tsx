import React from "react";
import "./App.scss";
import Main from "./containers/Main";
import {HelmetProvider} from "react-helmet-async";
import {Analytics} from "@vercel/analytics/react";

function App() {
  return (
    <HelmetProvider>
      <div>
        <Main />
        <Analytics />
      </div>
    </HelmetProvider>
  );
}

export default App;
