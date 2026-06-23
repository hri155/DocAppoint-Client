import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";

// Renders a Google sign-in button only when a client id is configured.
const GoogleButton = ({ from }) => {
  const { socialLogin } = useAuth();
  const navigate = useNavigate();
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  if (!clientId) return null;

  const handleSuccess = async (credentialResponse) => {
    try {
      const profile = jwtDecode(credentialResponse.credential);
      await socialLogin({
        name: profile.name,
        email: profile.email,
        photoURL: profile.picture,
      });
      toast.success("Logged in with Google!");
      navigate(from || "/", { replace: true });
    } catch (err) {
      toast.error("Google login failed. Please try again.");
    }
  };

  return (
    <div className="flex justify-center">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => toast.error("Google login failed.")}
        shape="pill"
        width="320"
      />
    </div>
  );
};

export default GoogleButton;
