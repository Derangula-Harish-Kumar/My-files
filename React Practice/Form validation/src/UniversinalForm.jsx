import React, { useState } from 'react'

const UniversinalForm = () => {

    const [data , setData] = useState({username:'',email:'',passward:''});
    
    const updateinput = (e)=>{
        const {name , value} = e.target;
        setData((preve)=>({
            ...preve,[name]:value
        }))
    };

    const Submit = (e)=>{
        e.preventDefault();
        console.log(data)
    }
  return (
    <div>
        <form onSubmit={Submit}>
            <label htmlFor="User name">User name</label>
            <input type="text" onChange={updateinput} name='username' value={data.name} /><br />

            <label htmlFor="">Email id</label>
            <input type="email" onChange={updateinput} name='email' value={data.email}  /> <br />

            <label htmlFor="passward">Passward</label>
            <input type="password" onChange={updateinput} name='passward' value={data.passward}  /> <br />

            <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default UniversinalForm
