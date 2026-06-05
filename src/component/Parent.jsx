import React, { useContext } from 'react'
import Child from './Child'
import { ThemeContext } from '../ThemeContext'

const Parent = () => {

  const {theme, setTheme } = useContext(ThemeContext)
  console.log(theme);

  function handleTheme(){  
    if(theme.color == "black"){
      setTheme({color:"white" , background: "black"})
    }else{
      setTheme({color:"black", background:"white"})
    }
    
  }

  return (
    <div>
      <div style={{color : theme.color , backgroundColor : theme.background}}>

    <h2>Welcome</h2>
    <p>Lorem ipsum dolor sit amet.</p>
    <button onClick={handleTheme}>Change theme</button>
    </div>
    <hr/>
      <Child />
    </div>
  )
}

export default Parent
