import React, { useState } from 'react'

const TestEma01 = () => {

  const [count, setCount] = useState(0);

  const funcTest = () => {

    setCount(count+1);
      
    return count
  }

  return (
      <button onClick={funcTest}>{count}</button>
  )
}

export default TestEma01