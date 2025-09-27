import React, {useState} from "react";

function MyComponent(){
    const [color, setColor] = useState("#d89090ff");
    function HandleColorChange(event){
        setColor(event.target.value);
    }

    return(
        <>
        <div className="color-picker-app"> 
            <h1>Color Picker App</h1>
            <div className="picked-color" style={{backgroundColor: color}}>
                <p>Selected Color: {color}</p>
            </div>

            <input type="color" value={color} onChange={HandleColorChange}/>

        </div>
        
        
        </>
    )

}

export default MyComponent;