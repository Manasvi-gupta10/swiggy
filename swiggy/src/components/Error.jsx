import { useRouteError } from "react-router-dom";

const Error = () => {
  const err = useRouteError();
  return (
    <div>
      <h1>OOPS!! SOMETHING WENT WRONG</h1>
      <h3>{err?.data || "An unexpected error occurred."}</h3>
      <h3>{err?.status || "No status code"}</h3>
      <h3>{err?.statusText || "Unknown Error"}</h3>
    </div>
  );
};

export default Error;
