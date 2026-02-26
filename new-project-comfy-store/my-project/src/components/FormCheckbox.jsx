// const FormCheckbox=({label, name})=>{
//     return (
//         <div>
//             <label>{label}</label>
//            <input type="checkbox" name={name}/>
//         </div>
//     )
// }
// export default FormCheckbox;


const FormCheckbox = ({ label, name, size, defaultValue }) => {
    return (
      <div>
        <label className="form-control items-center">
          <div className="label cursor-pointer">
            <span className="label-text capitalize">{label}</span>
          </div>
          <input
            type="checkbox"
            name={name}
            defaultChecked={defaultValue}
            className={`checkbox checkbox-primary ${size}`}
          />
        </label>
      </div>
    );
  };
  
  export default FormCheckbox;
  
  