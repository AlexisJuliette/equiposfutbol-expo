import { useState } from 'react';
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { actualizarEquipo, crearEquipo } from '../api/client';
import { estilos, colores } from '../estilos';

const CAMPOS_TEXTO = [
  ['nombre', 'Nombre'],
  ['eslogan', 'Eslogan'],
  ['tecnico', 'Tecnico'],
  ['pais', 'Pais'],
  ['ciudad', 'Ciudad'],
  ['categoria', 'Categoria'],
];

const CAMPOS_NUMERO = [
  ['goles', 'Goles'],
  ['partidosJugados', 'Partidos jugados'],
  ['partidosGanados', 'Partidos ganados'],
  ['empates', 'Empates'],
  ['campeonatos', 'Campeonatos'],
  ['expulsiones', 'Expulsiones'],
];

export default function EquipoFormScreen({ navigation, route }) {
  const equipo = route.params?.equipo || null;
  const editando = equipo !== null;

  const [datos, setDatos] = useState(() => {
    const inicial = {};
    CAMPOS_TEXTO.forEach(([clave]) => {
      inicial[clave] = equipo ? String(equipo[clave] ?? '') : '';
    });
    CAMPOS_NUMERO.forEach(([clave]) => {
      inicial[clave] = equipo ? String(equipo[clave] ?? 0) : '';
    });
    return inicial;
  });

  const [guardando, setGuardando] = useState(false);

  const cambiar = (clave, valor) => setDatos((d) => ({ ...d, [clave]: valor }));

  const guardar = async () => {
    const cuerpo = {};
    CAMPOS_TEXTO.forEach(([clave]) => {
      cuerpo[clave] = datos[clave].trim();
    });
    CAMPOS_NUMERO.forEach(([clave]) => {
      cuerpo[clave] = parseInt(datos[clave], 10) || 0;
    });

    setGuardando(true);
    try {
      if (editando) {
        await actualizarEquipo(equipo.id, cuerpo);
      } else {
        await crearEquipo(cuerpo);
      }
      navigation.goBack();
    } catch (e) {
      Alert.alert('No se pudo guardar', e.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <ScrollView style={estilos.pantalla}>
      <Text style={estilos.titulo}>
        {editando ? 'Editar equipo' : 'Nuevo equipo'}
      </Text>
      <Text style={estilos.subtitulo}>
        Los partidos ganados mas los empates no pueden superar los jugados
      </Text>

      {CAMPOS_TEXTO.map(([clave, etiqueta]) => (
        <TextInput
          key={clave}
          style={estilos.campo}
          placeholder={etiqueta}
          placeholderTextColor={colores.textoSuave}
          value={datos[clave]}
          onChangeText={(v) => cambiar(clave, v)}
        />
      ))}

      {CAMPOS_NUMERO.map(([clave, etiqueta]) => (
        <TextInput
          key={clave}
          style={estilos.campo}
          placeholder={etiqueta}
          placeholderTextColor={colores.textoSuave}
          keyboardType="numeric"
          value={datos[clave]}
          onChangeText={(v) => cambiar(clave, v)}
        />
      ))}

      <TouchableOpacity
        style={estilos.boton}
        onPress={guardar}
        disabled={guardando}
      >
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

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}