import {useState} from 'react'

/*
User types in input.
Clicks on button to see password.
Clicks on button to hide password.
 */


const App = () => {


  /*
  useState returns an array of 2 elements.
  First element is the actual variable with an initial value.
  Second element is a function that changes state.
   */

  const[inputType, setInputType] = useState(false)

  const handleClick = (event) => {
    event.preventDefault()
    // The result = !inputType is saying, if the click event is false, set it to true and vice versa.
    let result = !inputType
    setInputType(result)

    console.log("Clicked!!!!!!")

  }

  return (
      <>
        <h1>I am the App Component of State.</h1>
        <form action="">
          <label htmlFor="">Password:
            <input type={inputType ? "text" : "password"}/>
          </label>
          <button onClick={handleClick}>Show/Hide</button>
        </form>
      </>
  )
}

export default App;