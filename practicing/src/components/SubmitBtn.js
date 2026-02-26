import React from "react";
import { useNavigation } from "react-router-dom";

export default function SubmitBtn({ text }) {
  const { state } = useNavigation();
  const isSubmitting = state.submitting;

  return (
    <div>
      <button type="submit" className="btn btn-primary">
        {" "}
        {isSubmitting ? <span>Sending...</span> : text || "Submit"}
      </button>
    </div>
  );
}
