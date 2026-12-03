import { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { cores } from './global';
import Catalogo from './telas/Catalogo';
import Ofertas from './telas/Ofertas';
import Carrinho from './telas/Carrinho';
import Notificacoes from './telas/Notificacoes';
import Perfil from './telas/Perfil';
import Checkout from './telas/Checkout';
import Acompanhamento from './telas/Acompanhamento';

const Tabs = createBottomTabNavigator();

const ROTAS = {
  catalogo: 'Início',
  ofertas: 'Ofertas',
  carrinho: 'Carrinho',
  notificacoes: 'Notificações',
  perfil: 'Perfil',
  checkout: 'Checkout',
  acompanhamento: 'Acompanhamento',
};

const icone = (nome) => ({ color, size }) => <Ionicons name={nome} color={color} size={size} />;

const escondida = { tabBarButton: () => null, tabBarItemStyle: { display: 'none' } };

export function Routes({ usuario, setUsuario, carrinho, adicionar, mudarQtd, subtotal, totalPedido, finalizar, sair }) {
  const [pedidos, setPedidos] = useState(0);
  const totalItens = carrinho.reduce((soma, i) => soma + i.qtd, 0);

  const dados = { usuario, setUsuario, carrinho, adicionar, mudarQtd, subtotal, totalPedido };

  const irPara = (navigation) => (chave) => (chave === 'cadastro' ? sair() : navigation.navigate(ROTAS[chave]));

  return (
    <Tabs.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: cores.primaria }}>
      <Tabs.Screen name="Início" options={{ tabBarIcon: icone('home') }}>
        {({ navigation }) => <Catalogo {...dados} ir={irPara(navigation)} />}
      </Tabs.Screen>

      <Tabs.Screen name="Ofertas" options={{ tabBarIcon: icone('pricetag') }}>
        {({ navigation }) => <Ofertas {...dados} ir={irPara(navigation)} />}
      </Tabs.Screen>

      <Tabs.Screen name="Carrinho" options={{ tabBarIcon: icone('cart'), tabBarBadge: totalItens > 0 ? totalItens : undefined }}>
        {({ navigation }) => <Carrinho {...dados} ir={irPara(navigation)} />}
      </Tabs.Screen>

      <Tabs.Screen name="Notificações" options={{ tabBarIcon: icone('notifications') }}>
        {({ navigation }) => <Notificacoes {...dados} ir={irPara(navigation)} />}
      </Tabs.Screen>

      <Tabs.Screen name="Perfil" options={{ tabBarIcon: icone('person') }}>
        {({ navigation }) => <Perfil {...dados} ir={irPara(navigation)} />}
      </Tabs.Screen>

      <Tabs.Screen name="Checkout" options={escondida}>
        {({ navigation }) => (
          <Checkout key={`${pedidos}-${usuario.endereco}`} {...dados} ir={irPara(navigation)}
            finalizar={(total) => { finalizar(total); setPedidos(pedidos + 1); navigation.navigate('Acompanhamento'); }} />
        )}
      </Tabs.Screen>

      <Tabs.Screen name="Acompanhamento" options={escondida}>
        {({ navigation }) => <Acompanhamento key={pedidos} {...dados} ir={irPara(navigation)} />}
      </Tabs.Screen>
    </Tabs.Navigator>
  );
}