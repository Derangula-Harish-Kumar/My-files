import { use, useState } from "react"


export function SimpleForm(){

    const [name,setName] = useState('');
    const [password, setPasward] = useState('')

    function formsubmit(e){
        e.preventDefault();
        console.log(name);
        console.log(password)
    }
    

    return(   
<form onSubmit={formsubmit} className="max-w-sm mx-auto">
  <div className="mb-5">
    <label className="block mb-2.5 text-sm font-medium text-heading">usernamel</label>
    <input onChange={(e)=>{setName(e.target.value)}} type="text" id="email" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="name@flowbite.com" required />
  </div>
  
  <div className="mb-5">
    <label className="block mb-2.5 text-sm font-medium text-heading">Your password</label>
    <input onChange={(e)=>{setPasward(e.target.value)}} type="password" id="password" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="••••••••" required />
  </div>
  
  <button  type="submit" className=" bg-brand box-border border hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Submit</button>
</form>

    
    )
}