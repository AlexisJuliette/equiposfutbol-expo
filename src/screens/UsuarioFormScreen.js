import { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { actualizarUsuario, crearUsuario } from '../api/client';
import { estilos, colores } from '../estilos';

export default function UsuarioFormScreen({ navigation, route }) {
  const usuario = route.params?.usuario || null;
  const editando = usuario !== null;

  const [username, setUsername] = useState(usuario?.username || '');
  const [clave, setClave] = useState('');
  const [nombre, setNombre] = useState(usuario?.nombre || '');
  const [email, setEmail] = useState(usuario?.email || '');
  const [guardando, setGuardando] = useState(false);

  const guardar = async () => {
    setGuardando(true);
    try {
      if (editando) {
        await actualizarUsuario(usuario.id, {
          nombre: nombre.trim(),
          email: email.trim(),
        });
      } else {
        await crearUsuario({
          username: username.trim(),
          password: clave,
          nombre: nombre.trim(),
          email: email.trim(),
        });
      }
      navigation.goBack();
    } catch (e) {
      Alert.alert('No se pudo guardar', e.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <View style={estilos.pantalla}>
      <Text style={estilos.titulo}>
        {editando ? 'Editar usuario' : 'Nuevo usuario'}
      </Text>
      <Text style={estilos.subtitulo}>
        {editando
          ? 'El usuario y la contrasena no se editan desde aqui'
          : 'Usuario de 3 a 40 caracteres, contrasena de al menos 6'}
      </Text>

      <TextInput
        style={[estilos.campo, editando && { opacity: 0.5 }]}
        placeholder="Usuario"
        placeholderTextColor={colores.textoSuave}
        autoCapitalize="none"
        editable={!editando}
        value={username}
        onChangeText={setUsername}
      />

      {!editando && (
        <TextInput
          style={estilos.campo}
          placeholder="Contrasena"
          placeholderTextColor={colores.textoSuave}
          secureTextEntry
          value={clave}
          onChangeText={setClave}
        />
      )}

      <TextInput
        style={estilos.campo}
        placeholder="Nombre completo"
        placeholderTextColor={colores.textoSuave}
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={estilos.campo}
        placeholder="Correo"
        placeholderTextColor={colores.textoSuave}
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity style={estilos.boton} onPress={guardar} disabled={guardando}>
        <Text style={estilos.textoBoton}>
          {guardando ? 'Guardando...' : 'Guardar'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[estilos.boton, estilos.botonSecundario]}
        onPress={() => navigation.goBack()}
      >
        <Text style={estilos.textoBoton}>Cancelar</Text>
      </TouchableOpacity>
    </View>
  );
}