import React, { Component } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity
} from 'react-native';
 
class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      numero: 0,
      botao: 'VAI',
      ultimos: [] //troca por um Array para armazenar os últimos tempos
    };
    this.timer = null;
    this.vai = this.vai.bind(this);
    this.limpar = this.limpar.bind(this);
  }
 
  vai() {
    if (this.timer != null) {
      clearInterval(this.timer);
      this.timer = null;
      this.setState({ botao: 'VAI' });
    } else {
      this.timer = setInterval(() => {
        this.setState({
          numero: this.state.numero + 0.1
        });
      }, 100);
      this.setState({ botao: 'PARAR' });
    }
  }
 
  limpar() {
    if (this.timer != null) {
      clearInterval(this.timer);
      this.timer = null;
    }
   
    let novaLista = this.state.ultimos;
   
    if (this.state.numero > 0) {
      novaLista = [this.state.numero, ...this.state.ultimos].slice(0, 3);
    }
   
    this.setState({
      ultimos: novaLista,
      numero: 0,
      botao: 'VAI'
    });
  }
 
  render() {
    return (
      <View style={styles.container}>
       
        <View style={styles.areaCronometro}>
          <Image
            source={require('./assets/cronometro.png')}
            style={styles.cronometro}
          />
          <Text style={styles.timer}>
            {this.state.numero.toFixed(1)}
          </Text>
        </View>
 
        <Text style={styles.titulo}>CRONÔMETRO</Text>
        <Text style={styles.segundos}>segundos</Text>
 
        <View style={styles.btnArea}>
          <TouchableOpacity style={styles.btn} onPress={this.vai}>
            <Text style={styles.btnTexto}>{this.state.botao}</Text>
          </TouchableOpacity>
 
          <TouchableOpacity style={styles.btn} onPress={this.limpar}>
            <Text style={styles.btnTexto}>LIMPAR</Text>
          </TouchableOpacity>
        </View>
 
        <View style={styles.areaUltimos}>
          <Text style={styles.tituloHistorico}>Histórico (Últimos 3)</Text>
         
          {this.state.ultimos.length > 0
            ? this.state.ultimos.map((tempo, index) => (
                <View key={index} style={styles.cardUltimo}>
                  <Text style={styles.posicao}>{index + 1}º</Text>
                  <Text style={styles.ultimoValor}>{tempo.toFixed(1)} s</Text>
                </View>
              ))
            : <Text style={styles.ultimoVazio}>Nenhum tempo registrado</Text>
          }
        </View>
      </View>
    );
  }
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#381212'
  },
  areaCronometro: {
    width: 250,
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10
  },
  cronometro: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
    opacity: 0.9 // Deixa a imagem ligeiramente mais suave
  },
  timer: {
    position: 'absolute',
    color: '#FFF',
    fontSize: 48,
    fontWeight: 'bold',
    fontVariant: ['tabular-nums'], // Evita que os números fiquem pulando
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3
  },
  titulo: {
    color: '#efeb00',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 2, // Espaçamento entre as letras
    marginBottom: 5
  },
  segundos: {
    color: '#8A8A93',
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 2
  },
  btnArea: {
    flexDirection: 'row',
    marginTop: 40,
    paddingHorizontal: 20
  },
  btn: {
    flex: 1,
    height: 55,
    backgroundColor: '#381212',
    marginHorizontal: 10,
    borderRadius: 30, // Bordas bem redondas
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#efeb00',
    elevation: 5, // Sombra no Android
    shadowColor: '#efeb00', // Sombra neon no iOS
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 5
  },
  btnTexto: {
    color: '#efeb00',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1
  },
  areaUltimos: {
    marginTop: 40,
    width: '80%', // Limita a largura para os cards não ficarem gigantes
  },
  tituloHistorico: {
    color: '#8A8A93',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 15,
    textTransform: 'uppercase',
    letterSpacing: 1
  },
  cardUltimo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.05)', // Fundo translúcido
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 10,
    borderRadius: 12,
    borderLeftWidth: 4,
  },
  posicao: {
    color: '#8A8A93',
    fontSize: 18,
    fontWeight: 'bold'
  },
  ultimoValor: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold'
  },
  ultimoVazio: {
    color: '#555',
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 10
  }
});
 
export default App;
 