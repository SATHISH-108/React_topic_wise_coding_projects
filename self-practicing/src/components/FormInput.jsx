import React from "react";

const FormInput = ({ label, type, name, defaultValue }) => {
  return (
    <div>
      <label className="form-control">
        <div className="label">
          <span className="label-text capitalize font-semibold">{label}</span>
        </div>
        <input
          type={type}
          name={name}
          defaultValue={defaultValue}
          placeholder="Type here"
          className="input input-bordered"
        />
      </label>
    </div>
  );
};

export default FormInput;
