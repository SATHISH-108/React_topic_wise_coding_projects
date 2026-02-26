const FormSelect = ({ label, name, defaultValue, size, list }) => {
  // console.log(list)
  return (
    <div>
      <label className="form-control">
        <div className="label">
          <span className="label-text capitalize">{label}</span>
        </div>
        <select
          className={`select select-bordered ${size}`}
          name={name}
          id={name}
          defaultValue={defaultValue}
        >
          {/* {list.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          )
          )} */}
        </select>
      </label>
    </div>
  );
};

export default FormSelect;
