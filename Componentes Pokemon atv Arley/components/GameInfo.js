import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function GameInfo({ abrirModal }) {
  return (
    <View style={styles.card}>

      <Text style={styles.title}>
        Pokémon FireRed
      </Text>

      <Image
        source={{
          uri: "https://m.media-amazon.com/images/I/71iLh5opvHL._AC_UF1000,1000_QL80_.jpg",
        }}
        style={styles.image}
      />

      <Text style={styles.description}>
        Pokémon FireRed é um jogo de RPG e aventura lançado para
        Game Boy Advance. Nele, o jogador explora a região de Kanto,
        captura Pokémon e enfrenta diversos treinadores.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={abrirModal}
      >
        <Text style={styles.buttonText}>
          Ver capa e informações
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 18,
    marginBottom: 15,
    elevation: 3,
  },

  title: {
    color: "#222222",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
  },

  image: {
    width: "100%",
    height: 200,
    resizeMode: "contain",
    marginBottom: 15,
  },

  description: {
    color: "#444444",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#d62828",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
});