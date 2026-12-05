import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  Alert,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  eliminarUsuario,
  listarUsuarios,
  usuariosPorFecha,
  usuariosPorNombre,
} from '../api/client';
import { estilos, colores } from '../estilos';

export default function UsuariosScreen({ navigation }) {
  const [usuarios, setUsuarios] = useState([]);
  const [fragmento, setFragmento] = useState('');
  const [desde, setDesde] = useState('');
  const [hasta, setHasta] = useState('');
  const [cargando, setCargando] = useState(false);

  useFocusEffect(
    useCallback(() => {
      cargarTodos();
    }, [])
  );

  const ejecutar = async (accion, etiqueta) => {
    setCargando(true);
    try {
      const datos = await accion();
      setUsuarios(datos || []);
      if (etiqueta) {
        Alert.alert('Reporte', `${(datos || []).length} ${etiqueta}`);
      }
    } catch (e) {
      Alert.alert('Error', e.message);
    } finally {
      setCargando(false);
    }
  };

  const cargarTodos = () => ejecutar(listarUsuarios);

  const reporteNombre = () => {
    if (!fragmento.trim()) return Alert.alert('Escribe parte de un nombre');
    ejecutar(() => usuariosPorNombre(fragmento.trim()), 'coincidencias');
  };

  const reporteFecha = () => {
    if (!desde.trim() || !hasta.trim()) {
      return Alert.alert('Faltan fechas', 'Usa el formato 2026-12-01');
    }
    ejecutar(
      () => usuariosPorFecha(desde.trim(), hasta.trim()),
      'usuarios registrados en ese rango'
    );
  };

  const confirmarBorrado = (usuario) => {
    Alert.alert('Eliminar', `Seguro que quieres borrar ${usuario.username}?`, [
      { text: 'No', style: 'cancel' },
      {
        text: 'Si',
        style: 'destructive',
        onPress: async () => {
          try {
            await eliminarUsuario(usuario.id);
            cargarTodos();
          } catch (e) {
            Alert.alert('Error', e.message);
          }
        },
      },
    ]);
  };

  return (
    <View style={estilos.pantalla}>
      <TouchableOpacity
        style={estilos.boton}
        onPress={() => navigation.navigate('UsuarioForm', { usuario: null })}
      >
        <Text style={estilos.textoBoton}>+ Nuevo usuario</Text>
      </TouchableOpacity>

      <View style={estilos.fila}>
        <TextInput
          style={[estilos.campo, { flex: 1, marginBottom: 0 }]}
          placeholder="Parte del nombre"
          placeholderTextColor={colores.textoSuave}
          value={fragmento}
          onChangeText={setFragmento}
        />
        <TouchableOpacity
          style={[estilos.boton, estilos.botonSecundario, { marginBottom: 0, paddingHorizontal: 16 }]}
          onPress={reporteNombre}
        >
          <Text style={estilos.textoBoton}>Buscar</Text>
        </TouchableOpacity>
      </View>

      <View style={estilos.fila}>
        <TextInput
          style={[estilos.campo, { flex: 1, marginBottom: 0 }]}
          placeholder="2026-12-01"
          placeholderTextColor={colores.textoSuave}
          value={desde}
          onChangeText={setDesde}
        />
        <TextInput
          style={[estilos.campo, { flex: 1, marginBottom: 0 }]}
          placeholder="2026-12-31"
          placeholderTextColor={colores.textoSuave}
          value={hasta}
          onChangeText={setHasta}
        />
        <TouchableOpacity
          style={[estilos.boton, estilos.botonSecundario, { marginBottom: 0, paddingHorizontal: 12 }]}
          onPress={reporteFecha}
        >
          <Text style={estilos.textoBoton}>Fechas</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[estilos.boton, estilos.botonSecundario]}
        onPress={cargarTodos}
      >
        <Text style={estilos.textoBoton}>Ver todos</Text>
      </TouchableOpacity>

      <Text style={estilos.ayuda}>
        Toca para editar, manten pulsado para eliminar
      </Text>

      <FlatList
        data={usuarios}
        keyExtractor={(item) => item.id}
        refreshing={cargando}
        onRefresh={cargarTodos}
        ListEmptyComponent={
          !cargando && <Text style={estilos.ayuda}>No hay usuarios que mostrar</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={estilos.item}
            onPress={() => navigation.navigate('UsuarioForm', { usuario: item })}
            onLongPress={() => confirmarBorrado(item)}
          >
            <Text style={estilos.itemTitulo}>{item.nombre}</Text>
            <Text style={estilos.itemDetalle}>
              {item.username} · {item.email}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}