import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './src/screens/LoginScreen';
import MenuScreen from './src/screens/MenuScreen';
import EquiposScreen from './src/screens/EquiposScreen';
import EquipoFormScreen from './src/screens/EquipoFormScreen';
import UsuariosScreen from './src/screens/UsuariosScreen';
import UsuarioFormScreen from './src/screens/UsuarioFormScreen';
import { colores } from './src/estilos';

const Stack = createNativeStackNavigator();

const tema = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colores.fondo,
    card: colores.panel,
    text: colores.texto,
    border: colores.borde,
    primary: colores.acento,
  },
};

export default function App() {
  return (
    <NavigationContainer theme={tema}>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: { backgroundColor: colores.panel },
          headerTintColor: colores.texto,
        }}
      >
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Menu"
          component={MenuScreen}
          options={{ title: 'EquiposFutbol', headerBackVisible: false }}
        />
        <Stack.Screen name="Equipos" component={EquiposScreen} />
        <Stack.Screen
          name="EquipoForm"
          component={EquipoFormScreen}
          options={{ title: 'Equipo' }}
        />
        <Stack.Screen name="Usuarios" component={UsuariosScreen} />
        <Stack.Screen
          name="UsuarioForm"
          component={UsuarioFormScreen}
          options={{ title: 'Usuario' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}