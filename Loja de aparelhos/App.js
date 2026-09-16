import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Button,
  Switch,
  StyleSheet,
  ScrollView
} from 'react-native';

export default function App() {

  const [pesquisa, setPesquisa] = useState('');

  const [somenteDisponiveis, setSomenteDisponiveis] = useState(false);

  const [carrinho, setCarrinho] = useState([]);

  const produtos = [
    {
      id: 1,
      nome: 'Notebook',
      preco: 3500,
      disponivel: true
    },
    {
      id: 2,
      nome: 'Mouse',
      preco: 80,
      disponivel: true
    },
    {
      id: 3,
      nome: 'Teclado',
      preco: 150,
      disponivel: false
    },
    {
      id: 4,
      nome: 'Monitor',
      preco: 1200,
      disponivel: true
    },
    {
      id: 5,
      nome: 'Headset',
      preco: 250,
      disponivel: true
    },
    {
      id: 6,
      nome: 'Webcam',
      preco: 300,
      disponivel: true
    }
  ];

  function adicionarCarrinho(produto) {

    const produtoExistente = carrinho.find(
      (item) => item.produto.id === produto.id
    );

    if (produtoExistente) {

      setCarrinho(
        carrinho.map((item) =>
          item.produto.id === produto.id
            ? {
                ...item,
                quantidade: item.quantidade + 1
              }
            : item
        )
      );

    } else {

      setCarrinho([
        ...carrinho,
        {
          produto: produto,
          quantidade: 1
        }
      ]);
    }
  }

  function aumentarQuantidade(id) {

    setCarrinho(
      carrinho.map((item) =>
        item.produto.id === id
          ? {
              ...item,
              quantidade: item.quantidade + 1
            }
          : item
      )
    );
  }

  function diminuirQuantidade(id) {

    setCarrinho(
      carrinho.map((item) =>
        item.produto.id === id
          ? {
              ...item,
              quantidade:
                item.quantidade > 1
                  ? item.quantidade - 1
                  : 1
            }
          : item
      )
    );
  }

  function finalizarCompra() {

    if (carrinho.length === 0) {
      alert('O carrinho está vazio.');
      return;
    }

    alert('Compra realizada com sucesso!');

    setCarrinho([]);
  }

  const produtosFiltrados = produtos.filter((produto) => {

    const correspondePesquisa =
      produto.nome
        .toLowerCase()
        .includes(pesquisa.toLowerCase());

    const correspondeDisponibilidade =
      !somenteDisponiveis ||
      produto.disponivel;

    return (
      correspondePesquisa &&
      correspondeDisponibilidade
    );
  });

  const quantidadeItens = carrinho.reduce(
    (quantidade, item) =>
      quantidade + item.quantidade,
    0
  );


  const total = carrinho.reduce(
    (soma, item) =>
      soma +
      item.produto.preco * item.quantidade,
    0
  );

  return (

    <ScrollView
      contentContainerStyle={styles.container}
    >

      <Text style={styles.titulo}>
        Minha Loja
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Pesquisar produto..."
        value={pesquisa}
        onChangeText={setPesquisa}
      />

      <View style={styles.filtro}>

        <Text style={styles.textoFiltro}>
          Somente disponíveis
        </Text>

        <Switch
          value={somenteDisponiveis}
          onValueChange={setSomenteDisponiveis}
        />

      </View>

      <Text style={styles.subtitulo}>
        Produtos
      </Text>


      {produtosFiltrados.length === 0 ? (

        <Text style={styles.mensagem}>
          Nenhum produto encontrado.
        </Text>

      ) : (

        produtosFiltrados.map((produto) => (

          <View
            key={produto.id}
            style={styles.produto}
          >

            <Text style={styles.nomeProduto}>
              {produto.nome}
            </Text>

            <Text style={styles.preco}>
              R$ {produto.preco.toFixed(2)}
            </Text>

            <Text style={styles.status}>
              {produto.disponivel
                ? 'Disponível'
                : 'Indisponível'}
            </Text>

            <Button
              title="Adicionar"
              onPress={() =>
                adicionarCarrinho(produto)
              }
              disabled={!produto.disponivel}
            />

          </View>

        ))
      )}

      <View style={styles.carrinho}>

        <Text style={styles.carrinhoTitulo}>
          Carrinho
        </Text>


        {carrinho.length === 0 ? (

          <Text style={styles.mensagem}>
            O carrinho está vazio.
          </Text>

        ) : (

          carrinho.map((item) => (

            <View
              key={item.produto.id}
              style={styles.itemCarrinho}
            >

              <Text style={styles.nomeCarrinho}>
                {item.produto.nome}
              </Text>

              <Text>
                Preço: R$ {item.produto.preco.toFixed(2)}
              </Text>

              <Text style={styles.quantidade}>
                Quantidade: {item.quantidade}
              </Text>

              <Text style={styles.subtotal}>
                Subtotal: R$ {
                  (
                    item.produto.preco *
                    item.quantidade
                  ).toFixed(2)
                }
              </Text>

              <View style={styles.botoes}>

                <View style={styles.botao}>
                  <Button
                    title="-"
                    onPress={() =>
                      diminuirQuantidade(
                        item.produto.id
                      )
                    }
                  />
                </View>

                <View style={styles.botao}>
                  <Button
                    title="+"
                    onPress={() =>
                      aumentarQuantidade(
                        item.produto.id
                      )
                    }
                  />
                </View>

              </View>

            </View>

          ))
        )}

        <Text style={styles.carrinhoTitulo}>
          Itens: {quantidadeItens}
        </Text>

        <Text style={styles.total}>
          Total: R$ {total.toFixed(2)}
        </Text>

        <Button
          title="Finalizar compra"
          onPress={finalizarCompra}
        />

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#f2f2f2',
    flexGrow: 1
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25
  },

  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 15
  },

  filtro: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20
  },

  textoFiltro: {
    fontSize: 16
  },

  subtitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10
  },

  produto: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15
  },

  nomeProduto: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5
  },

  preco: {
    fontSize: 18,
    marginBottom: 5
  },

  status: {
    marginBottom: 10
  },

  mensagem: {
    textAlign: 'center',
    marginVertical: 20,
    fontSize: 16
  },

  carrinho: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
    marginBottom: 30
  },

  carrinhoTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10
  },

  itemCarrinho: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 15,
    marginBottom: 15
  },

  nomeCarrinho: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 5
  },

  quantidade: {
    fontSize: 16,
    marginTop: 5
  },

  subtotal: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 5
  },

  botoes: {
    flexDirection: 'row',
    marginTop: 10
  },

  botao: {
    width: 60,
    marginRight: 10
  },

  total: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15
  }

});