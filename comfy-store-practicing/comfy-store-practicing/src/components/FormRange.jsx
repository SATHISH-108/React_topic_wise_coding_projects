// import { formatPrice } from "../Utilies/index";
// import { useState } from "react";
// const FormRange = ({ name, label, defaultValue, size }) => {
//     const minValue=0;
//     const maxValue=100000
//     const step=1000
//     const [activePrice, setActivePrice]= useState(maxValue)
//     return (
//         <div>
//             <label className="form-control ">
//                 <div className="label">
//                     <span className="label-text">{label} {formatPrice(activePrice)}</span>
//                 </div>
//                 <input type="range" name={name} defaultValue={defaultValue}
//                 onChange={(e)=>setActivePrice(e.target.value)}
//                 min={minValue}
//                 max={maxValue}
//                 value={activePrice}
//                 step={step}
//                     className={`range range-border ${size}`}
//                 />
//                    <span className="label-text">{minValue} {formatPrice(activePrice)}</span>
//             </label>
//         </div>
//     )
// }
// export default FormRange

import {useState} from "react"
import {formatPrice} from "../Utilies/index"
const FormRange = ({label, type,  size, name, defaultValue}) => {
    const min=0;
    const max=100000;
    const step=1000;
    const [selectedPrice,setSelectedPrice]= useState(max)
    return (
        <div>
            <label className="form-control w-full max-w-xs">
                <div className="label">
                    <span className="label-text">{label} {formatPrice(selectedPrice)}</span>
                </div>
                <input type={type} className={size} name={name}
                defaultValue={defaultValue}
                onChange={(e)=>setSelectedPrice(e.target.value)}
                min={min}
                max={max}
                value={selectedPrice}
                step={step}
                />
                <div className="label">
                    <span className="label-text-alt">{min} Max: {formatPrice(max)}</span>
                </div>
            </label>
        </div>
    )
}
export default FormRange