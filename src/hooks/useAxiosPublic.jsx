import axios from "axios";

const baseUrl = axios.create({
  baseURL: "/data",
  headers: {
    "Content-Type": "application/json",
  },
});

function useAxiosPublic() {
  return baseUrl;
}

export default useAxiosPublic;
