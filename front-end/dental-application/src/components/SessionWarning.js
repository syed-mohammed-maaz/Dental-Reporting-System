import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SessionWarning = () => {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const loginTime = localStorage.getItem("loginTime");
    if (!loginTime) return;

    const sessionExpiry = parseInt(loginTime) + 60 * 1000; // 7 days

    const checkExpiry = () => {
      const timeRemaining = sessionExpiry - Date.now();

      if (timeRemaining <= 5 * 60 * 1000 && timeRemaining > 0) {
        toast.warn(`Session expires in ${Math.floor(timeRemaining / 1000)} seconds! Save your work.`);
      }

      if (timeRemaining <= 0) {
        toast.error("Session expired! Please refresh.");
      }
    };

    checkExpiry();
    const interval = setInterval(checkExpiry, 1000);

    return () => clearInterval(interval);
  }, []);

  return null; // No UI needed, toast will handle warnings
};

export default SessionWarning;
