import { View, Text } from 'react-native';
import { estilos } from '../global';

export default function Cabecalho({ titulo, aoVoltar }) {
  return (
    <View style={estilos.grupo}>
      {aoVoltar && <Text style={estilos.titulo} onPress={aoVoltar}>←</Text>}
      <Text style={estilos.titulo}>{titulo}</Text>
    </View>
  );
}
