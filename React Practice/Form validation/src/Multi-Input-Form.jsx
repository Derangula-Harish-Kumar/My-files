import { useState } from "react"


export function MultiInputForm(){
    const [data,setData] = useState({name:'',email:'',age:'',})

    function formsubmit(e){
        e.preventDefault();
        console.log(data)
    }

    function inputChange(e){
        const {name,value} = e.target
        setData((prev)=>({
            ...prev,[name]:value
           
        }))
         
    }


    return(
        <form onSubmit={formsubmit} className="max-w-sm mx-auto">
  <div className="mb-5">
    <label className="block mb-2.5 text-sm font-medium text-heading">usernamel</label>
    <input 
    onChange={inputChange} 
    name="name"
    value={data.value}
    type="text" 
    id="email" 
    className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="name@flowbite.com" required />
  </div>
  
  <div className="mb-5">
    <label className="block mb-2.5 text-sm font-medium text-heading">Email Id</label>
    <input 
    onChange={inputChange} 
    name="email"
    value={data.email}
    type="email"  
    className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" required />
  </div>
  
  <div className="mb-5">
    <label className="block mb-2.5 text-sm font-medium text-heading">Age</label>
    <input 
    onChange={inputChange} 
    name="age"
    value={data.age}
    type="number" 
    className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" required />
  </div>

  <button  type="submit" className=" bg-brand box-border border hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Submit</button>
</form>
    )
}