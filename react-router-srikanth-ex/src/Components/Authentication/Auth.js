import React, { useState, useContext } from "react";
const AuthContext = React.createContext();
// AuthProvider will access for every component bcz we globally declared.
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const login = (username) => {
    // setUser(username);
  };
  const logout = () => {
    setUser(null);
  };
  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
//Coustom Hook useAuth
//instead of consumer we are using function calling (custom hook function calling)
export const useAuth = () => {
  return useContext(AuthContext);
};
