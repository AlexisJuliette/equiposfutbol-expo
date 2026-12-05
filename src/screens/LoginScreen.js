import { useEffect, useRef, useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Accelerometer, LightSensor } from 'expo-sensors';
import { login, recuperarClave } from '../api/client';
import { estilos, colores } from '../estilos';

export default function LoginScreen({ navigation }) {
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [cargando, setCargando] = useState(false);
  const [lux, setLux] = useState(null);

  const ultimaSacudida = useRef(0);

  useEffect(() => {
    Accelerometer.setUpdateInterval(200);
    const subAcelerometro = Accelerometer.addListener(({ x, y, z }) => {
      const fuerza = Math.sqrt(x * x + y * y + z * z);
      const ahora = Date.now();
      if (fuerza > 2.5 && ahora - ultimaSacudida.current > 1500) {
        ultimaSacudida.current = ahora;
        setUsuario('');
        setClave('');
        Alert.alert('Campos limpiados', 'Detectamos que agitaste el telefono');
      }
    });

    let subLuz = null;
    LightSensor.isAvailableAsync().then((disponible) => {
      if (disponible) {
        LightSensor.setUpdateInterval(1000);
        subLuz = LightSensor.addListener(({ illuminance }) => setLux(illuminance));
      }
    });

    return () => {
      subAcelerometro && subAcelerometro.remove();
      subLuz && subLuz.remove();
    };
  }, []);

  const entrar = async () => {
    if (!usuario.trim() || !clave) {
      Alert.alert('Faltan datos', 'Escribe usuario y contrasena');
      return;
    }
    setCargando(true);
    try {
      const user = await login(usuario.trim(), clave);
      navigation.replace('Menu', { nombre: user.nombre });
    } catch (e) {
      const mensaje =
        e.status === 401
          ? 'Usuario o contrasena incorrectos'
          : e.message || 'No se pudo conectar con el servidor';
      Alert.alert('No se pudo entrar', mensaje);
    } finally {
      setCargando(false);
    }
  };

  const recuperar = async () => {
    if (!usuario.includes('@')) {
      Alert.alert('Escribe tu correo', 'Pon el correo en el primer campo');
      return;
    }
    try {
      await recuperarClave(usuario.trim());
      Alert.alert('Listo', 'Si el correo existe, recibiras una clave temporal');
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={estilos.centrada}>
      <Text style={[estilos.titulo, { textAlign: 'center', fontSize: 28 }]}>
        EquiposFutbol
      </Text>
      <Text style={[estilos.subtitulo, { textAlign: 'center' }]}>
        Universidad de Cartagena
      </Text>

      <TextInput
        style={estilos.campo}
        placeholder="Usuario o correo"
        placeholderTextColor={colores.textoSuave}
        autoCapitalize="none"
        value={usuario}
        onChangeText={setUsuario}
      />
      <TextInput
        style={estilos.campo}
        placeholder="Contrasena"
        placeholderTextColor={colores.textoSuave}
        secureTextEntry
        value={clave}
        onChangeText={setClave}
      />

      <TouchableOpacity style={estilos.boton} onPress={entrar} disabled={cargando}>
        <Text style={estilos.textoBoton}>
          {cargando ? 'Validando...' : 'Ingresar'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[estilos.boton, estilos.botonSecundario]}
        onPress={recuperar}
      >
        <Text style={estilos.textoBoton}>Olvide mi contrasena</Text>
      </TouchableOpacity>

      <Text style={estilos.sensores}>
        {lux === null
          ? 'Sensor de luz no disponible'
          : `Luz: ${Math.round(lux)} lx (${lux < 15 ? 'poca luz' : 'buena luz'})`}
        {'\n'}Agita el telefono para limpiar los campos
      </Text>
    </View>
  );
}