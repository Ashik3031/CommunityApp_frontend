import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "./../services/api";

type UserType = {
  _id: string;
  name: string;
  email: string;
};

type AuthContextType = {
  user: UserType | null;
  token: string | null;
  loading: boolean;
  login: (user: UserType, token: string) => Promise<void>; // ✔ Correct
  registerUser: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  loading: true,
  login: async () => {},
  registerUser: async () => {},
  logout: async () => {},
});

export const AuthProvider = ({ children }: any) => {
  const [user, setUser] = useState<UserType | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // LOAD STORED TOKEN + USER
  useEffect(() => {
    const loadAuth = async () => {
      try {
        const savedUser = await AsyncStorage.getItem("USER");
        const savedToken = await AsyncStorage.getItem("TOKEN");

        if (savedUser) setUser(JSON.parse(savedUser));
        if (savedToken) {
          setToken(savedToken);
          API.defaults.headers.common["Authorization"] = `Bearer ${savedToken}`;
        }
      } catch (err) {
        console.log("Error loading auth:", err);
      }

      setLoading(false);
    };

    loadAuth();
  }, []);

  // LOGIN — accept (user, token)
  const login = async (userData: UserType, tokenData: string) => {
    await AsyncStorage.setItem("USER", JSON.stringify(userData));
    await AsyncStorage.setItem("TOKEN", tokenData);

    API.defaults.headers.common["Authorization"] = `Bearer ${tokenData}`;

    setUser(userData);
    setToken(tokenData);
  };

  // REGISTER
  const registerUser = async (name: string, email: string, password: string) => {
    await API.post("/auth/register", { name, email, password });
  };

  // LOGOUT
  const logout = async () => {
    await AsyncStorage.removeItem("USER");
    await AsyncStorage.removeItem("TOKEN");

    API.defaults.headers.common["Authorization"] = "";

    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        registerUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
