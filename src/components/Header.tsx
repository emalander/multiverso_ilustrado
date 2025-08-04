
import React from 'react'
import { useMemo, Dispatch } from "react";
import type { CartItem } from "../types";
import type { CartActions } from '../reducers/cart-reducers';
type HeaderProps = {
  cart: CartItem[]
  dispatch: Dispatch<CartActions>
  clearCart:() => void
}

export default function Header({
  cart,
  dispatch
}:HeaderProps) {

    // state deriv.
    const isEmpty = useMemo(() => cart.length === 0, [cart]); // solo cuando cart se modifica

    const cartTotal = useMemo(
      () => cart.reduce((total, item) => total + item.quantity * item.price, 0),
      [cart],
    );
    const cartCantTotal = useMemo(
      () => cart.reduce((total, item) => total + item.quantity, 0),
      [cart],
    );

  return (
    <header className="py-5 header">
      <div className="container-xl">
        <div className="row justify-content-center justify-content-md-between">
          <div className="col-8 col-md-3">
            <a href="index.html">
              <img
                className="img-fluid"
                src="/img/logo_multiverso.png"
                alt="imagen logo"
              />
            </a>
          </div>
          <nav className="col-md-6 a mt-5 d-flex align-items-start justify-content-end">
            <div className="carrito">
              <img
                className="img-fluid"
                src="/img/carrito.png"
                alt="imagen carrito"
              />

              <div id="carrito" className="bg-white p-3">
                {isEmpty ? (
                  <p className="text-center">El carrito esta vacio</p>
                ) : (
                  <>
                    <table className="table">
                      <thead className="table-carrito">
                        <tr>
                          <th>Imagen</th>
                          <th>Nombre</th>
                          <th>Precio</th>
                          <th colSpan={4}>Cantidad</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cart.map(
                          (
                            monster, // una vez x cada elemento en el Cart
                          ) => (
                            <tr key={monster.id}>
                              <td>
                                <img
                                  src={`/img/${monster.image}.png`}
                                  alt="imagen monster"
                                />
                              </td>
                              <td className="td-carrito">{monster.name}</td>
                              <td className="td-carrito">${monster.price}</td>
                              <td>
                                <button
                                  type="button"
                                  className="btn"
                                  onClick={() => dispatch({type:'decreaseCant',payload:{id:monster.id}})}
                                >
                                  <img
                                    className="btn-minus"
                                    src="/img/minus-svgrepo-com.svg"
                                    alt="svg minus"
                                  />
                                </button>
                                {/**/}
                              </td>
                              <td className="td-carrito">{monster.quantity}</td>
                              <td>
                                <button
                                  type="button"
                                  className="btn"
                                  onClick={() => dispatch({type:'increaseCant', payload:{id:monster.id}})}
                                >
                                  <img
                                    className="btn-plus"
                                    src="/img/plus-svgrepo-com.svg"
                                    alt="svg plus"
                                  />
                                </button>
                              </td>
                              <td className="td-cant">
                                <button
                                  className="btn"
                                  type="button"
                                  onClick={() => dispatch({type:'remove-from-cart', payload:{id:monster.id}}) }
                                >
                                  <img
                                    className="btn-cancel"
                                    src="/img/cancel-svgrepo-com.svg"
                                    alt="svg cancel"
                                  />
                                </button>
                              </td>
                            </tr>
                          ),
                        )}
                      </tbody>
                    </table>
                    <p className="text-end">
                      Total a pagar:{" "}
                      <span className="fw-bold">${cartTotal}</span>
                    </p>
                  </>
                )}
                <button
                  className="btn btn-dark w-100 mt-3 p-2"
                  onClick={() => dispatch({type: 'clear-cart'})}
                >
                  Vaciar Carrito
                </button>
              </div>
            </div>
            <div className="cant-carrito">{cartCantTotal}</div>
          </nav>
        </div>
      </div>
    </header>
  );
}
