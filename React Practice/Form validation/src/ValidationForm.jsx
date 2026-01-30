import React, { useState } from 'react'

const ValidationForm = () => {

    // FIX: useState returns an array [value, setValue], not an object.
    // FIX: Corrected typo "Passward" to "Password" for consistency.
    const [userdata , setUserdata] = useState({UserName:'',Email:'',Password:''});
    const [error , setError] = useState({});

    const inputChange = (e)=>{
        // This function updates the state when any input field changes.
        setUserdata({
            ...userdata,[e.target.name]: e.target.value
        })
    };

    //Hear we write all form errors / validations
    const Validations =()=>{
        const allErrors ={}

        // FIX: Corrected typo in error message "User Nmae" to "User Name".
        if(!userdata.UserName){
            allErrors.UserName="Enter User Name"
        }

        // ADDED: Validation for the Email field.
        if(!userdata.Email){
            allErrors.Email="Enter Email"
        } else if (!/\S+@\S+\.\S+/.test(userdata.Email)) {
            // ADDED: Regex to check for a valid email format.
            allErrors.Email = "Email is not valid";
        }

        // ADDED: Validation for the Password field.
        if(!userdata.Password){
            allErrors.Password="Enter Password"
        }


        setError(allErrors);
        // This will return 'true' if no errors were found, and 'false' otherwise.
        return Object.keys(allErrors).length === 0;
    }

    const FormSubmit = (e)=>{
        e.preventDefault();

        // The form will only submit if the Validations() function returns true.
        if(Validations()){
            alert('Form Submited');
        }
        console.log(userdata);
    } 



  return (
    <div>
        <form onSubmit={FormSubmit}>
            <h1>User Login Form</h1>

            {/* FIX: Corrected typo in label "User Nmae" to "User Name". */}
            <label htmlFor="Username">User Name</label>
            <input type="text" onChange={inputChange} name='UserName' value={userdata.UserName} />
            {/* ADDED: Display validation error for UserName if it exists. */}
            {error.UserName && <p style={{color: 'red'}}>{error.UserName}</p>}

            <label htmlFor="email">Email ID</label>
            <input type="email" onChange={inputChange} name="Email"  value={userdata.Email} id="" />
            {/* ADDED: Display validation error for Email if it exists. */}
            {error.Email && <p style={{color: 'red'}}>{error.Email}</p>}

            {/* FIX: Corrected typo in label "Passeard" to "Password". */}
            <label htmlFor="Password">Password</label>
            {/* 
              FIX: Changed input type to "password" to mask characters.
              FIX: Corrected name attribute from "Passward" to "Password" to match state.
            */}
            <input type="password" onChange={inputChange} name="Password"  value={userdata.Password} id="" />
            {/* ADDED: Display validation error for Password if it exists. */}
            {error.Password && <p style={{color: 'red'}}>{error.Password}</p>}

            <button type="submit">Submit</button>
            
        </form>
      
    </div>
  )
}

export default ValidationForm