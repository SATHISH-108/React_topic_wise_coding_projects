// const FormSelect=({label, name, size, defaultValue, list})=>{
//     return (
//         <label className="form-control w-full max-w-xs">
//   <div className="label">
//     <span className="label-text">{label}</span>
//   </div>
//   <select id={name} name={name} defaultValue={defaultValue}>
//     {list.map((item)=><option key={item} value={item}>{item}</option>)}
//   </select>
// </label>
//     )
// }
// export default FormSelect



const FormSelect=({label, name,size , list, defaultValue})=>{
  return (
    <div>
      <label className="form-control w-full max-w-xs">
  <div className="label">
    <span className="label-text">{label}</span>
  </div>
 <select name={name} id={name} className={size} defaultValue={defaultValue}>
  {list.map((item)=>{
    return <option name={name} key={item} value={item} >{item}</option>
  })}
 </select>
</label>
    </div>
  )
}
export default FormSelect