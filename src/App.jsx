import React from 'react'
import Header from "./components/Header";
import Monster from "./components/Monster";
import { useReducer, useEffect } from "react";
import { cartReducer, initialState } from "./reducers/cart-reducers";

function App() {

  const [state, dispatch] = useReducer (cartReducer, initialState)

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.cart));
  }, [state.cart]);

  console.log(state)

  return (
    <>
      <Header
        cart={state.cart}
        dispatch={dispatch}
      />
      <main className="container-xl mt-5">
        <h3 className="text-center title-monsters">Avatares Destacados</h3>
        <div className="row mt-5">
          {state.data.map((monster) => (
            <Monster 
              key={monster.id} 
              monster={monster} 
              dispatch={dispatch} />
          ))}
        </div>
      </main>

      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-center footer-text ">
            Multiverse - Todos los derechos Reservados - 2025
          </p>
          
        </div>
      </footer>
    </>
  );
}

export default App;
