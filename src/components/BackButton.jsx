import { useNavigate } from "react-router-dom";

export default function BackButton({ to, label = "Back" }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) navigate(to);
    else if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  return (
    <button className="back-btn" onClick={handleClick} aria-label="Go back">
      <span aria-hidden="true">←</span> {label}
    </button>
  );
}
