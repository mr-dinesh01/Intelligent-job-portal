import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function Activate() {
  const { token } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const activate = async () => {
      await API.get(`/auth/activate/${token}`);
      alert("Activated!");
      navigate("/");
    };

    activate();
  }, []);

  return <h3>Activating...</h3>;
}

export default Activate;