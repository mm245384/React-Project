import React, { useState } from 'react'

const useCounter = () => {

  let [counter , setCounter] = useState(0);
  let increase = ()=> setCounter (counter + 1);
  return {counter , increase};
  
};
export default useCounter;