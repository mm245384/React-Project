import React, { useContext } from 'react'
import { UserContext } from '../UserContext'

const Child = () => {

    const nameChild = useContext(UserContext)

    console.log(nameChild)

  return (
    <div>
      <p>name : {nameChild} </p>
    </div>
  )
}

export default Child
