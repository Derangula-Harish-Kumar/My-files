import React, { useState } from 'react'
import RenderingOne from './RenderingOne'
import RenderingSecond from './RenderingSecond'

const Rendering = () => {

    const [component,setComponent] = useState();

    function btnClick (e){
        switch(e){
            case "OneRender":
                setComponent(<RenderingOne/>);
                break;
            case "SecondRender":
                setComponent(<RenderingSecond />);
                break;
        }
    }

  return (
    <div>
        <h3>Rendering components</h3>

        <button onClick={()=>btnClick("OneRender")} >One Rendering</button>
        <button onClick={()=>btnClick("SecondRender")}>Second Rendering</button>

        <div>
            {
                component
            }
        </div>
    </div>
  )
}

export default Rendering
