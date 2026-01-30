import { useState } from "react"


export default function App(){

  const [number,setnumber] = useState(0)

  

   const user = JSON.parse(localStorage.getItem('user'))

  // const user = localStorage.getItem('user')

   console.log(user)

   function Decrease(params) {
    return(
      setnumber(number-1)
    )
  }

   function Increase(params) {
    return(
      setnumber(number+1)
    )
  }

  return(
    <div className="flex justify-center items-center h-screen flex-col">
      <div>
        <div id="count" className="w-[200px] h-[200px] bg-neutral-600 text-white text-3xl text-center place-content-center">{number}</div>
      </div>
      <div>
        <button onClick={Decrease} id="Decrease" className="border bg-amber-200 px-2 mr-5">Decrease</button>
        <button onClick={Increase} id="Increase" className="border bg-amber-200 px-2 mt-2">Increase</button>
      </div>
    </div>
  )
}