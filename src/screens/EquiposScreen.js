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
  eliminarEquipo,
  equiposPorPais,
  equiposPorRendimiento,
  listarEquipos,
} from '../api/client';
import { estilos, colores } from '../estilos';

export default function EquiposScreen({ navigation }) {
  const [equipos, setEquipos] = useState([]);
  const [pais, setPais] = useState('');
  const [goles, setGoles] = useState('');
  const [cargando, setCargando] = useState(false);

  useFocusEffect(
    useCallback(() => {
      cargarTodos();
    }, [])
  );

  const ejecutar = async (accion, mensajeExito) => {
    setCargando(true);
    try {
      const datos = await accion();
      setEquipos(datos.equipos || []);
      if (mensajeExito) {
        Alert.alert('Reporte', `${datos.total} ${mensajeExito}`);
      }
    } catch (e) {
      Alert.alert('Error', e.message);
    } finally {
      setCargando(false);
    }
  };

  const cargarTodos = () => ejecutar(listarEquipos);

  const reportePais = () => {
    if (!pais.trim()) return Alert.alert('Escribe un pais');
    ejecutar(() => equiposPorPais(pais.trim()), `equipos en ${pais.trim()}`);
  };

  const reporteGoles = () => {
    const minimo = parseInt(goles, 10);
    if (isNaN(minimo)) return Alert.alert('Escribe un numero de goles');
    ejecutar(
      () => equiposPorRendimiento(minimo),
      `equipos con ${minimo} goles o mas`
    );
  };

  const confirmarBorrado = (equipo) => {
    Alert.alert('Eliminar', `Seguro que quieres borrar ${equipo.nombre}?`, [
      { text: 'No', style: 'cancel' },
      {
        text: 'Si',
        style: 'destructive',
        onPress: async () => {
          try {
            await eliminarEquipo(equipo.id);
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
        onPress={() => navigation.navigate('EquipoForm', { equipo: null })}
      >
        <Text style={estilos.textoBoton}>+ Nuevo equipo</Text>
      </TouchableOpacity>

      <View style={estilos.fila}>
        <TextInput
          style={[estilos.campo, { flex: 1, marginBottom: 0 }]}
          placeholder="Pais"
          placeholderTextColor={colores.textoSuave}
          value={pais}
          onChangeText={setPais}
        />
        <TouchableOpacity
          style={[estilos.boton, estilos.botonSecundario, { marginBottom: 0, paddingHorizontal: 16 }]}
          onPress={reportePais}
        >
          <Text style={estilos.textoBoton}>Buscar</Text>
        </TouchableOpacity>
      </View>

      <View style={estilos.fila}>
        <TextInput
          style={[estilos.campo, { flex: 1, marginBottom: 0 }]}
          placeholder="Goles minimos"
          placeholderTextColor={colores.textoSuave}
          keyboardType="numeric"
          value={goles}
          onChangeText={setGoles}
        />
        <TouchableOpacity
          style={[estilos.boton, estilos.botonSecundario, { marginBottom: 0, paddingHorizontal: 16 }]}
          onPress={reporteGoles}
        >
          <Text style={estilos.textoBoton}>Filtrar</Text>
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
        data={equipos}
        keyExtractor={(item) => item.id}
        refreshing={cargando}
        onRefresh={cargarTodos}
        ListEmptyComponent={
          !cargando && <Text style={estilos.ayuda}>No hay equipos que mostrar</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={estilos.item}
            onPress={() => navigation.navigate('EquipoForm', { equipo: item })}
            onLongPress={() => confirmarBorrado(item)}
          >
            <Text style={estilos.itemTitulo}>{item.nombre}</Text>
            <Text style={estilos.itemDetalle}>
              {item.ciudad}, {item.pais} · {item.goles} goles · {item.campeonatos} titulos
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}