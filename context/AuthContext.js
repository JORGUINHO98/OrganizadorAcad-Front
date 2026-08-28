import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as AuthApi from '../api/AuthApi';
import { setToken, setOnSesionExpirada } from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restaurarSesion = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        const storedToken = await AsyncStorage.getItem('token');
        if (storedUser && storedToken) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
        }
      } catch (e) {
        // arranca sin sesión si algo falla
      } finally {
        setLoading(false);
      }
    };
    restaurarSesion();

    setOnSesionExpirada(() => {
      signOut();
    });
  }, []);

  const signIn = async (email, password) => {
    const { user: loggedUser, token } = await AuthApi.login(email, password);
    await AsyncStorage.setItem('token', token);
    await AsyncStorage.setItem('user', JSON.stringify(loggedUser));
    setToken(token);
    setUser(loggedUser);
    return loggedUser;
  };

  const signUp = async (payload) => {
    const { user: newUser, token } = await AuthApi.register(payload);
    await AsyncStorage.setItem('token', token);
    await AsyncStorage.setItem('user', JSON.stringify(newUser));
    setToken(token);
    setUser(newUser);
    return newUser;
  };

  const signOut = async () => {
    try {
      await AsyncStorage.multiRemove(['token', 'user']);
    } finally {
      setToken(null);
      setUser(null);
    }
  };

  const isDocente = user?.rol?.nombre === 'Docente';
  const isEstudiante = user?.rol?.nombre === 'Estudiante';

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut, isDocente, isEstudiante }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
