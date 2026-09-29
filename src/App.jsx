
import React, { useEffect } from "react"
import './App.css';
import { useTranslation } from "react-i18next";
import { Fragment } from "react";

function App() {
  const { t, i18n } = useTranslation();
  return (
    <Fragment>
      <main className="mainWelcome">
        <div className="mainContent">
          <div className="menuContainer">
            <div className="title">
              <h1>Mulligan Calculator se ha movido a PTCGTools</h1>
            </div>
            <a href="https://ptcg-tools.vercel.app"><button>Ir a PTCGTools</button></a>
          </div>
          <div className="menuContainer">
            <div className="title">
              <h1>Mulligan Calculator has been moved to PTCGTools</h1>
            </div>
            <a href="https://ptcg-tools.vercel.app"><button>Go to PTCGTools</button></a>
          </div>
        </div>
      </main>
    </Fragment>
  )
}

export default App
