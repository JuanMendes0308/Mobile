import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
} from "react-native";

export default function GameInfo() {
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
        captura Pokémon, enfrenta treinadores e busca conquistar
        o título de Campeão da Liga Pokémon.
      </Text>

      <Text style={styles.sectionTitle}>
        📋 Informações
      </Text>

      <Text style={styles.info}>
        🎮 Gênero: RPG / Aventura
      </Text>

      <Text style={styles.info}>
        🎯 Plataforma: Game Boy Advance
      </Text>

      <Text style={styles.info}>
        📅 Lançamento: 2004
      </Text>

      <Text style={styles.info}>
        🌎 Região: Kanto
      </Text>

      <Text style={styles.info}>
        🏢 Desenvolvedora: Game Freak
      </Text>

      <Text style={styles.info}>
        🏢 Publicadora: Nintendo
      </Text>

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

  sectionTitle: {
    color: "#d62828",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 12,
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
  },

  info: {
    color: "#333333",
    fontSize: 16,
    marginBottom: 10,
  },
});
