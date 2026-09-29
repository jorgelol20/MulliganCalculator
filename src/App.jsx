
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
        <div>
          <section>
            <h1>PTCGTools. Multitool application for Pokémon TCG players.</h1>
            <h2>Our own deckbuild with multifilter searcher.</h2>
            <h2>Pokémon TCG Mulligan & Opening Hand Simulator</h2>
            <p>
              Most calculators use simple math. We use <strong>brute-force Monte Carlo simulations</strong>.
              By simulating thousands of random opening hands from your actual deck list, we provide a
              real-world look at your deck's consistency and mulligan probability.
            </p>
            <ul>
              <li>Real-world shuffle simulation (Monte Carlo method).</li>
              <li>Instant import from TCG Live and Limitless formats.</li>
              <li>Accurate Basic Pokémon draw rates.</li>
            </ul>
          </section>
          <section>
            <h1>PTCGTools. Aplicación multiherramienta para jugadores de Pokémon TCG</h1>
            <h2>Creador de mazos propio con buscador incorporado.</h2>
            <h2>Calculadora y Simulador de Mulligan para Pokémon TCG</h2>
            <p>
              No te quedes solo con la teoría. Nuestro simulador realiza <strong>miles de pruebas de "fuerza
                bruta"</strong>
              generando manos aleatorias reales para decirte cuántas veces tendrás que hacer mulligan con tu mazo de
              <strong>Pokémon TCG Live</strong> o <strong>Limitless</strong>.
            </p>
            <ul>
              <li>Real-world shuffle simulation (Monte Carlo method).</li>
              <li>Instant import from TCG Live and Limitless formats.</li>
              <li>Accurate Basic Pokémon draw rates.</li>
            </ul>
          </section>
        </div>
      </main>

    </Fragment>
  )
}

export default App
