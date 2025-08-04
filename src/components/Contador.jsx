import { useReducer, useState } from "react";

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "sumar":
      return { count: state.count++ };
    case "restar":
      return { count: state.count-- };

    default:
      return state;
  }
}

const Contador = () => {
  const [count, setCount] = useState(0);

  const sumar = () => dispatch({ type: "sumar" });
  const restar = () => dispatch({ type: "restar" });

  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Contador Reducer</h2>
      <h2>{state.count}</h2>
      <nav>
        <button onClick={sumar}>+</button>
        <button onClick={restar}>-</button>
      </nav>
    </div>
  );
};

export default Contador;
