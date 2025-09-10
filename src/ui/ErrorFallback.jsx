import GlobalStyles from "../styles/GlobalStyles";
import ErrorUI from "./ErrorUI";

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <>
      <GlobalStyles />
      <ErrorUI
        title="Something went wrong"
        message={error.message}
        actionLabel="← Go back"
        onAction={resetErrorBoundary}
      />
    </>
  );
}

export default ErrorFallback;
