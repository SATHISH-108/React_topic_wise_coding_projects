import React from "react";
import { useNavigation } from "react-router-dom";
const SubmitBtn = ({ text }) => {
  const navigation = useNavigation();
  console.log(navigation);
  const isSubmitting = navigation.state === "submitting";
  return (
    <div className="text-center">
      <button
        type="submit"
        className="btn btn-primary btn-block capitalize"
        disabled={isSubmitting}
      >
        {navigation.state === isSubmitting ? (
          <>
            <span className="loading loading-spinner loading-lg">
              Sending...
            </span>
          </>
        ) : (
          text || "submit"
        )}
      </button>
    </div>
  );
};

export default SubmitBtn;
