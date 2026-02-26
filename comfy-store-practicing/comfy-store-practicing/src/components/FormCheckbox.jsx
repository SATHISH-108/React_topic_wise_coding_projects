// const FormCheckbox = ({ label, name, size, defaultValue }) => {
//     return (
//       <div>
//         <label className="form-control items-center">
//           <div className="label cursor-pointer">
//             <span className="label-text capitalize">{label}</span>
//           </div>
//           <input
//             type="checkbox"
//             name={name}
//             defaultChecked={defaultValue}
//             className={`checkbox checkbox-primary ${size}`}
//           />
//         </label>
//       </div>
//     );
//   };
  
//   export default FormCheckbox;




const FormCheckbox = ({ name, type, label, size, defaultValue }) => {
    return (
        <div>
            <label className="form-control w-full max-w-xs">
                <div className="label">
                    <span className="label-text">{label}</span>
                </div>
                <input type={type} name={name} className={size}
                    defaultChecked={defaultValue} />
            </label>
        </div>
    )
}
export default FormCheckbox