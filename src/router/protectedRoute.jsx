import { useNavigate, Navigate } from "react-router-dom";
import { useState, useEffect, cloneElement } from "react";
import { getProfileApi } from "../services/AuthApi";

export const ProtectedRoute = ({ children }) => {
    const [loading, setLoading] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const checkAuth = async () => {
            try {
                setLoading(true);
                const userData = await getProfileApi();

                if (userData.user) {
                    setIsLoggedIn(true);
                    // console.log("Login successfully");
                    // navigate("/", { replace: true });
                } else {
                    setIsLoggedIn(false);
                    navigate("/login", { replace: true });
                }
            } catch (e) {
                setIsLoggedIn(false);
                // navigate("/login", { replace: true });
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, [navigate]);

    if (loading) return <div>Loading...</div>;

    if (!isLoggedIn) return <Navigate to="/login" replace />;

    return cloneElement(children);
};
