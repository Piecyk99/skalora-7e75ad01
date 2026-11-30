import { useEffect } from "react";

const PrivacyRedirect = () => {
  useEffect(() => {
    window.location.replace("/polityka-prywatnosci/index.html");
  }, []);

  return null;
};

export default PrivacyRedirect;
