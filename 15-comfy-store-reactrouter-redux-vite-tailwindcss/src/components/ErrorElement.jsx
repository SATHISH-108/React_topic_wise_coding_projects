import { useRouteError } from "react-router-dom";
const ErrorElement = () => {
  const error = useRouteError();
  console.log(error);
  const {message}=error
  console.log(message)
  return (
    <div>
      <h4 className="text-4xl font-bold text-center">There was an error..</h4>
      <p className="text-xl font-bold mt-8 text-center">{message}...</p>
    </div>
  );
};

export default ErrorElement;
