// const FormInput=({type, name, label, size, placeholder, defaultValue})=>{
//     return (
//         <div>
//         <label className="form-control w-full max-w-xs">
//   <div className="label">
//     <span className="label-text">{label}</span>
//   </div>
//   <input type={type} placeholder={placeholder} name={name} defaultValue={defaultValue}
//   className={`input input-bordered ${size}`} 
//   />
// </label>
// </div>
//     )
// }
// export default FormInput;



const FormInput=({label,type, name, size,placeholder, defaultValue})=>{
  return (
    <div>
    <label className="form-control w-full max-w-xs">
  <div className="label">
    <span className="label-text">{label}</span>
  </div>
  <input type={type} name={name} placeholder={placeholder} className={size} defaultValue={defaultValue}/>
</label>
</div>
  )
}
export default FormInput