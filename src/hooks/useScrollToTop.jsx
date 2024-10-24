import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function useScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    // sessionStorage.removeItem("storageCollectionData");
  }, [pathname]);
}

export default useScrollToTop;
