// const FormInput=({type, label, name, size})=>{
//     return (
//         <div>
//             <label>{label}</label>
//             <input type={type} name={name} className={`input input-bordered ${size}`}/>
//         </div>
//     )
// }
// export default FormInput


const FormInput = ({ name, defaultValue, type, label , size}) => {
  return (
    <div>
      <label className="form-control">
        <div className="label">
          <span className="label-text capitalize">{label}</span>
        </div>
        <input
          type={type}
          name={name}
          defaultValue={defaultValue}
          className={`input input-bordered ${size}`}
        />
      </label>
    </div>
  );
};

export default FormInput;


  