import { createContext, useState } from "react"; //1

export const authContext = createContext(); //2

//we will wrap tha app with this provider ,so the children represents the App component
export const Authprovider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const saveToken = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };
  const removeToken = () => {
    localStorage.clear();
    setToken(null);
  };

  return (
    //this means we will wrap authprovider with app.jsx and app can access the auth context,which provides the value
    <authContext.Provider value={{ token, saveToken, removeToken }}>
      {children}
    </authContext.Provider>
  );
};
