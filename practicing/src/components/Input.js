const Input = ({ text, type, defaultValue, name, label }) => {
  return (
    <div>
      <label className="form-control ">
        <span className="label-text">{label}</span>
      </label>
      <input
        type={type}
        defaultValue={defaultValue}
        name={name}
        className="input input-bordered"
      />
    </div>
  );
};
export default Input;
