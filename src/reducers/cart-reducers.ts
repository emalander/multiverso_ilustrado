import { db } from "../data/db";
import { CartItem, Monster } from "../types";

export type CartActions =
  { type: "add-to-cart", payload: { item: Monster } }
  | { type: "remove-from-cart", payload: { id: Monster["id"] } }
  | { type: "decreaseCant", payload: { id: Monster["id"] } }
  | { type: "increaseCant", payload: { id: Monster["id"] } }
  | { type: "clear-cart" };

export type CartState = {
  data: Monster[];
  cart: CartItem[];
};

const initialCart = () => {
  const localStorageCart = localStorage.getItem("cart");
  return localStorageCart ? JSON.parse(localStorageCart) : [];
};

export const initialState: CartState = {
  data:db,
  cart:initialCart()
}

const MAX_ITEMS = 4;
const MIN_ITEMS = 1;

export const cartReducer = (
    state:CartState = initialState,
    action:CartActions
  ) => {
    if(action.type === "add-to-cart") {

      const itemExists = state.cart.find((element) => element.id === action.payload.item.id);
      let updatedCart: CartItem[] = []

      if (itemExists) {
        updatedCart = state.cart.map(item => {
          if(item.id === action.payload.item.id) {
            if(item.quantity < MAX_ITEMS){
              return {...item, quantity: item.quantity + 1}
            }else {
              return item
            }
          } else {
            return item
          }
        })
      } else {
        const newItem : CartItem = {...action.payload.item, quantity:1}
        updatedCart = [...state.cart, newItem]
      }
      return {
        ...state,
        cart:updatedCart
      }
    }
    if(action.type === "remove-from-cart") {
      
      const updatedCart = state.cart.filter(item => item.id !== action.payload.id)
      return {
        ...state,
        cart:updatedCart
      }
    }
    if(action.type === "decreaseCant") {
      console.log('from decrease ')
      const cart = state.cart.map((item) => {
        // recorre cada elemento
        if (action.payload.id === item.id && item.quantity > MIN_ITEMS) {
          return {
            ...item, // mantiene los detalles que no se modifican
            quantity: item.quantity - 1, // decrementa la cantidad
          }
        }
        return item; // devuelve el elemento
      })
      return {
        ...state,
        cart
      }
    }
    if(action.type === "clear-cart") {

      return {
        ...state,
        cart:[]
      }
    }
    if(action.type === "increaseCant"){
      
      const cart = state.cart.map((item) => {
        // go through each element
        if (item.id === action.payload.id  && item.quantity < MAX_ITEMS) {
          return {
            ...item, // keeps the details that are not modified
            quantity: item.quantity + 1, // increases the amount by 1
          };
        }
        return item;
      })
      return {
        ...state,
        cart
      }
    }
}

