import React, { useContext } from 'react'
import Parent from './Parent'
import { UserContext } from '../UserContext'
import useCounter from '../useCounter'

const Grand = () => {
    // const user = useContext(UserContext)
    // console.log(user)
    const {counter, increase} = useCounter()
    console.log(counter);
  return (
    <div>
      <Parent />
      <p>{counter}</p>
      <button onClick={increase}>+</button>
    </div>
  )
}

export default Grand;
