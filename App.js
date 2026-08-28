import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

import { AuthProvider, useAuth } from './context/AuthContext';
import { colors } from './styles/theme';

// Vistas de autenticación
import Welcome from './views/Welcome';
import Login from './views/Login';
import Register from './views/Register';

// Vistas principales
import Home from './views/Home';
import Materias from './views/Materias';
import MateriaDetalle from './views/MateriaDetalle';
import Tareas from './views/Tareas';
import NuevaTarea from './views/NuevaTarea';
import TareaDetalle from './views/TareaDetalle';
import User from './views/User';
import Rol from './views/Rol';

const AuthStack = createNativeStackNavigator();
const RootStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// --- Stack de autenticación: Bienvenida -> Login / Registro ---
function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Welcome" component={Welcome} />
      <AuthStack.Screen name="Login" component={Login} />
      <AuthStack.Screen name="Register" component={Register} />
    </AuthStack.Navigator>
  );
}

// --- Tabs inferiores: Inicio / Materias / Tareas / Perfil ---
function TabsNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textLight,
        tabBarStyle: { height: 62, paddingBottom: 8, paddingTop: 6, borderTopWidth: 0, elevation: 8 },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ color, focused }) => {
          const icons = {
            Inicio: focused ? 'home' : 'home-outline',
            Materias: focused ? 'book' : 'book-outline',
            Tareas: focused ? 'list' : 'list-outline',
            Perfil: focused ? 'person' : 'person-outline',
          };
          return <Ionicons name={icons[route.name]} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Inicio" component={Home} />
      <Tab.Screen name="Materias" component={Materias} />
      <Tab.Screen name="Tareas" component={Tareas} />
      <Tab.Screen name="Perfil" component={User} />
    </Tab.Navigator>
  );
}

// --- Drawer que envuelve las Tabs (menú lateral con Roles como extra) ---
function DrawerNavigator() {
  const { isDocente } = useAuth();

  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: colors.primary,
        drawerType: 'front',
      }}
    >
      <Drawer.Screen
        name="Organizador"
        component={TabsNavigator}
        options={{ drawerLabel: 'Inicio', drawerIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} /> }}
      />
      {isDocente && (
        <Drawer.Screen
          name="RolesAdmin"
          component={Rol}
          options={{ drawerLabel: 'Administrar Roles', drawerIcon: ({ color, size }) => <Ionicons name="shield-outline" size={size} color={color} /> }}
        />
      )}
    </Drawer.Navigator>
  );
}

// --- Stack principal: Drawer(Tabs) + pantallas de detalle a pantalla completa ---
function MainNavigator() {
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      <RootStack.Screen name="DrawerRoot" component={DrawerNavigator} />
      <RootStack.Screen name="MateriaDetalle" component={MateriaDetalle} options={{ animation: 'slide_from_right' }} />
      <RootStack.Screen name="NuevaTarea" component={NuevaTarea} options={{ animation: 'slide_from_bottom' }} />
      <RootStack.Screen name="TareaDetalle" component={TareaDetalle} options={{ animation: 'slide_from_right' }} />
    </RootStack.Navigator>
  );
}

function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return <NavigationContainer>{user ? <MainNavigator /> : <AuthNavigator />}</NavigationContainer>;
}

export default function App() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}
