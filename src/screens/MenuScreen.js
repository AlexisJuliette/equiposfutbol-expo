import { Text, TouchableOpacity, View } from 'react-native';
import { estilos } from '../estilos';

export default function MenuScreen({ navigation, route }) {
  const nombre = route.params?.nombre || '';

  return (
    <View style={estilos.centrada}>
      <Text style={[estilos.titulo, { textAlign: 'center' }]}>Menu principal</Text>
      <Text style={[estilos.subtitulo, { textAlign: 'center' }]}>
        {nombre ? `Bienvenido ${nombre}` : ''}
      </Text>

      <TouchableOpacity
        style={estilos.boton}
        onPress={() => navigation.navigate('Equipos')}
      >
        <Text style={estilos.textoBoton}>Equipos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={estilos.boton}
        onPress={() => navigation.navigate('Usuarios')}
      >
        <Text style={estilos.textoBoton}>Usuarios</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[estilos.boton, estilos.botonSecundario, { marginTop: 24 }]}
        onPress={() => navigation.replace('Login')}
      >
        <Text style={estilos.textoBoton}>Cerrar sesion</Text>
      </TouchableOpacity>
    </View>
  );
}