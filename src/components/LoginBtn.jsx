import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const LoginBtn = () => {
  const { isLoggedIn, login, logout } = useContext(AuthContext);
  return (
    <div>
      {isLoggedIn ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <button onClick={login}>Login</button>
      )}
    </div>
  );
};

export default LoginBtn;
