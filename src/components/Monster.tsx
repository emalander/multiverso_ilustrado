import React from 'react'
import {Dispatch} from 'react'
import type { Monster } from "../types";
import type { CartActions } from '../reducers/cart-reducers';

type MonsterProps={
  monster: Monster,
  dispatch: Dispatch<CartActions>
}

export default function Monster({ monster, dispatch }: MonsterProps) {
  
  const { id, 
    name, 
    price, 
    image, 
    description } = monster;

  return (
    <div className="col-md-6 col-lg-4 my-4 row align-items-center">
      <div className="col-4">
        <img className="img-fluid" src={`/img/${image}.png`} alt="monster-1" />
        <p className="price-text">${price}</p>
      </div>
      <div className="col-8">
        <h3 className="text-black fs-4 fw-bold text-uppercase">{name}</h3>
        <p>{description}</p>

        <button
          type="button"
          className="btn btn-dark btn-comprar w-200"
          onClick={() => dispatch({type: 'add-to-cart',payload:{item:monster}})}
        >
          comprar
        </button>
      </div>
    </div>
  );
}
