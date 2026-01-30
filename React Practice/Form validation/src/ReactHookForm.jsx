import React from 'react'
import {useForm} from 'react-hook-form'

const ReactHookForm = () => {

    const { register, handleSubmit, formState: { errors } } = useForm();

    // FIX: Corrected the function name from 'onsubmit' to 'onSubmit'
    const onSubmit = (data) => {
        console.log(data)
    }

    return (
       // FIX: Corrected typo in CSS class from 'items-cente' to 'items-center'
       <div className='w-full flex justify-center items-center'>
            {/* FIX: Corrected the callback in handleSubmit from 'onsubmit' to 'onSubmit' */}
            <form onSubmit={handleSubmit(onSubmit)} className='border flex justify-center items-center' >
                <label htmlFor="username">User Name</label>
                <input type="text" {...register("username", { required: "User Name is required" })} name="username" id="username" />
                {/* ADDED: Display validation error for username */}
                {errors.username && <p style={{ color: 'red' }}>{errors.username.message}</p>}

                <label htmlFor="email">Email ID</label>
                <input type="email" {...register("email", { required: "Email ID is required", pattern: { value: /\S+@\S+\.\S+/, message: "Entered value does not match email format" }})} name="email" id="email" />
                {/* ADDED: Display validation error for email */}
                {errors.email && <p style={{ color: 'red' }}>{errors.email.message}</p>}

                {/* FIX: Corrected typo in label from 'Passwaod' to 'Password' */}
                <label htmlFor="password">Password</label>
                <input type="password" {...register("password", { required: "Password is required", minLength: { value: 6, message: "Password must have at least 6 characters" }})} name="password" id="password" />
                {/* ADDED: Display validation error for password */}
                {errors.password && <p style={{ color: 'red' }}>{errors.password.message}</p>}

                <button type="submit">Submit</button>
            </form>
       </div>
    )
}

export default ReactHookForm