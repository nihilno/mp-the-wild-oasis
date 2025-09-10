import { useNavigate, useRouteError } from "react-router-dom";
import ErrorUI from "../ui/ErrorUI";

function Error() {
  const navigate = useNavigate();
  const error = useRouteError();

  return (
    <ErrorUI
      title="Something went wrong..."
      message={error.data || error.message}
      actionLabel="← Go back"
      onAction={() => navigate(-1)}
    />
  );
}

export default Error;
