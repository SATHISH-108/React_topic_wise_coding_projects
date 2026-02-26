import { useState } from "react";
import { formatPrice } from "../utils";
// import { formatPrice } from "../utils/index";
const FormRange = ({ label, name, size, price }) => {
  const step = 1000;
  const maxPrice = 100000;
  const [selectedPrice, setSelectedPrice] = useState(price || maxPrice);

  return (
    <div>
      <label className="form-control">
        <div className="label">
          <span className="label-text capitalize">{label}</span>
          <span>{formatPrice(selectedPrice)}</span>
        </div>
        <input
          type="range"
          name={name}
          min={0}
          max={maxPrice}
          value={selectedPrice}
          className={`range range-bordered ${size}`}
          step={step}
          onChange={(e) => setSelectedPrice(e.target.value)}
        />
      </label>
      <div className="w-full flex items-center justify-between px-2 mt-2 text-xs">
        <span className="text-md font-bold">0</span>
        <span className="text-md font-bold">
          Max: {formatPrice(selectedPrice)}
        </span>
      </div>
    </div>
  );
};

export default FormRange;
