import { Content } from "./Content"
import { Slider } from "./ImeSlider"



export function Body(){
    return(
       <div className="flex justify-between">
        <Content />
        <Slider />
       
       </div>
    )
}