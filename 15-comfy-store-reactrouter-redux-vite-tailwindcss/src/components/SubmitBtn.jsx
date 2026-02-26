import { useNavigation } from "react-router-dom";

const SubmitBtn = ({ text }) => {
  const navigation = useNavigation();
  // console.log(navigation);
  const isSubmitting = navigation.state === "submitting";
  return (
    <div>
      <button
        type="submit"
        className="btn btn-primary btn-block capitalize"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <div>
            <span className="loading loading-ring loading-lg">sending..</span>
          </div>
        ) : (
          text || "submit"
        )}
      </button>
    </div>
  );
};

export default SubmitBtn;
