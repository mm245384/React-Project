import React from 'react'
import Grand from './Component/Grand'
import { UserContext } from './UserContext'
import Child from './Component/Child'
import { ThemeContext } from './ThemeContext'
import { useState } from 'react'
import { useReducer } from 'react'

// function reducer(state , action) {

  
//   console.log(state);
//   console.log(action);
//   if (action.order == "Plus"){
//     return state + 1
//   }else if(action.order == "Minus"){
//     return state - 1
//   }
//   switch (action.order) {
//     case "Multiply4":
//       return state * 4;
//     case "Divide2":
//       return state / 2;
//       default:
//         return state;
      
//   }  
// }

function handleForm(state , action) {

  console.log(action);
  switch(action.type){
    case "setName" :
      return {...state , Name : action.value}
      case "setEmail":
        return {...state , Email: action.value}
  }
  
}
const App = () => {
  const values = {
    Name : "",
    Email : ""
  }
  // const [count , dispatch] = useReducer(reducer , 19)
  const [form , dispatch] = useReducer(handleForm, values)


// console.log(count);




// let [count2 , setcount2] = useState(0)

// setcount2 (count2 + 1)

  let user = "Mohamed"

  //let theme = "light"
  let [theme, setTheme ] = useState({color:"black", backgroundcolor:"white"});

  return (

    <>
    {/* <Grand/> */}
    <form >
      <input onChange={(e)=> dispatch({type : "setName" , value: e.target.value})} type="text" placeholder="Name" />
      <input onChange={(event)=> dispatch({type : "setEmail" , value : event.target.value})} type="email" placeholder="Email"/>

    </form>
    <h1>{form.Name}</h1>
    <h1>{form.Email}</h1>


    <hr />
    {/* <input type="text"  onChange={(event)=> {console.log(event.target.value);}} />     */}
   {/* <h3>{count}</h3>
   <button onClick={()=> dispatch({order : "Plus"}) }>+</button>
   <button onClick={()=> dispatch ({order : "Minus"})}>-</button>
   <button onClick={()=> dispatch ({order : "Multiply4"})}>*4</button>
   <button onClick={()=> dispatch ({order : "Divide2"})}>/2</button> */}
   {/* [*4] , [/2]*/}
    
     <div>
      <UserContext.Provider value={user}>
        <ThemeContext.Provider value={{theme , setTheme }}>
      <Grand /> 
        </ThemeContext.Provider>
      </UserContext.Provider>
     </div> 
    </>
  );
}

export default App
