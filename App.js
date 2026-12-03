import { useState } from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import Cadastro from './src/telas/Cadastro';
import { Routes } from './src/routes';
import { USUARIO_INICIAL } from './src/data';

export default function App() {
  const [logado, setLogado] = useState(false);   
  const [usuario, setUsuario] = useState(USUARIO_INICIAL); 
  const [carrinho, setCarrinho] = useState([]); 
  const [totalPedido, setTotalPedido] = useState(0);

  const adicionar = (produto) => setCarrinho((itens) => itens.find((i) => i.id === produto.id)
    ? itens.map((i) => (i.id === produto.id ? { ...i, qtd: i.qtd + 1 } : i))
    : [...itens, { ...produto, qtd: 1 }]);

  const mudarQtd = (id, valor) => setCarrinho((itens) =>
    itens.map((i) => (i.id === id ? { ...i, qtd: i.qtd + valor } : i)).filter((i) => i.qtd > 0));

  const subtotal = carrinho.reduce((soma, i) => soma + i.preco * i.qtd, 0);

  const finalizar = (total) => { setTotalPedido(total); setCarrinho([]); };

  return (
    <View style={{ flex: 1 }}>
      {logado ? (
        <NavigationContainer>
          <Routes usuario={usuario} setUsuario={setUsuario} carrinho={carrinho} adicionar={adicionar} mudarQtd={mudarQtd}
            subtotal={subtotal} totalPedido={totalPedido} finalizar={finalizar} sair={() => setLogado(false)} />
        </NavigationContainer>
      ) : (
        <Cadastro ir={() => setLogado(true)} usuario={usuario} setUsuario={setUsuario} />
      )}
    </View>
  );
}
