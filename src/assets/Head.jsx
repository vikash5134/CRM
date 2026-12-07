import { useEffect, useState } from 'react'
function Head() {
  const[count,setCount] = useState(0);
  const name="Vikash    x       ,"
  const increment=()=>{
    setCount(count+1)
  }
   const decrement=()=>{
    setCount(count-1)
  }
   const reset=()=>{
    setCount(0)
  }

  useEffect(()=>{
    console.log("count has changed :", count)
  },[count]);
  
  return (
    <div>
      <h1>{name}</h1>
      <h2>count :{count}</h2>
      <button onClick={increment}>increment</button>
      <button onClick={decrement}>decrement</button>
      <button onClick={reset}>reset</button>
    </div>
  )
}
export default Head