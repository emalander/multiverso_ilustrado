import React from "react";
import { createContext, useState, useContext } from "react";

export const ContextTest = () => {
  const userContext = React.createContext();

  function foo() {
    const [org, setOrg] = useState("Pluralsight");

    console.log("foo");
    return (
      <userContext.Provider value={org}>
        <h1>{`"\This is "${org}".com\"`}</h1>
        <Baz />
        <Baz />
      </userContext.Provider>
    );
  }

  function Baz() {
    const org = useContext(userContext);
    return <h2>Welcome to {org}!</h2>;
  }

  foo();
};
