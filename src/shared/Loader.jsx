import { Rings } from "react-loader-spinner";

function Loader() {
  return (
    <Rings
      visible={true}
      height="100"
      width="100"
      color="#0C61E5"
      ariaLabel="rings-loading"
      wrapperStyle={{}}
      wrapperClass=""
    />
  );
}

export default Loader;
