import React from 'react'

const Props = (props) => {
  return (
    <div>
      <nav className='border flex justify-between items-center m-5'>
            <div>{props.title}</div>
            <div className='flex justify-between items-center gap-8'>
                {
                    props.names.map(data=><p>{data}</p>)
                }
            </div>
            <div>
                <button type="submit">Login</button>
            </div>
      </nav>
    </div>
  )
}

export default Props
