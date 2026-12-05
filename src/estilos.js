import { StyleSheet } from 'react-native';

export const colores = {
  fondo: '#141A2E',
  panel: '#1B2340',
  borde: '#2C3658',
  acento: '#5C6BC0',
  texto: '#FFFFFF',
  textoSuave: '#B0B0B0',
  peligro: '#C0392B',
};

export const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.fondo,
    padding: 16,
  },
  centrada: {
    flex: 1,
    backgroundColor: colores.fondo,
    padding: 24,
    justifyContent: 'center',
  },
  titulo: {
    color: colores.texto,
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitulo: {
    color: colores.textoSuave,
    fontSize: 14,
    marginBottom: 24,
  },
  campo: {
    backgroundColor: colores.panel,
    borderColor: colores.borde,
    borderWidth: 1,
    borderRadius: 8,
    color: colores.texto,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    fontSize: 15,
  },
  boton: {
    backgroundColor: colores.acento,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  botonSecundario: {
    backgroundColor: colores.panel,
    borderColor: colores.borde,
    borderWidth: 1,
  },
  botonPeligro: {
    backgroundColor: colores.peligro,
  },
  textoBoton: {
    color: colores.texto,
    fontWeight: '700',
    fontSize: 14,
  },
  fila: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  item: {
    backgroundColor: colores.panel,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  itemTitulo: {
    color: colores.texto,
    fontSize: 16,
    fontWeight: '600',
  },
  itemDetalle: {
    color: colores.textoSuave,
    fontSize: 13,
    marginTop: 2,
  },
  ayuda: {
    color: colores.textoSuave,
    fontSize: 12,
    marginBottom: 8,
  },
  sensores: {
    color: colores.textoSuave,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 28,
  },
});