import ClipLoader from "react-spinners/ClipLoader";

function LoadingSpinner({ loading }) {
  return (
    <ClipLoader color="#3498db" loading={loading} size={50} />
  );
}

export default LoadingSpinner