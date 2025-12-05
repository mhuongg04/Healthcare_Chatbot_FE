const handleLogout = () => {
    localStorage.removeItem("auth-token");
    window.location.href = "/login";
}

export default handleLogout;