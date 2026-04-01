import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, View, Image, StyleSheet } from "react-native";

const colorsByType: Record<string, string> = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

export default function Details() {
  const [pokemon, setPokemon] = useState<any>(null);
  const params = useLocalSearchParams();

  useEffect(() => {
    fetchPokemon();
  }, []);

  async function fetchPokemon() {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${params.name}`
      );
      const data = await response.json();
      setPokemon(data);
    } catch (e) {
      console.log(e);
    }
  }

  if (!pokemon) {
    return (
      <View style={styles.loader}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const mainType = pokemon.types[0].type.name;
  const bgColor = colorsByType[mainType];

  return (
    <View style={{ flex: 1, backgroundColor: bgColor }}>
      {/* HERO */}
      <View style={styles.hero}>
        <Image
          source={{ uri: pokemon.sprites.front_default }}
          style={styles.heroImage}
        />
        <Text style={styles.heroName}>{pokemon.name}</Text>
      </View>

      {/* CONTENT */}
      <ScrollView style={styles.content}>
        {/* TYPES */}
        <View style={styles.typeRow}>
          {pokemon.types.map((t: any) => (
            <View
              key={t.type.name}
              style={[
                styles.badge,
                { backgroundColor: colorsByType[t.type.name] },
              ]}
            >
              <Text style={styles.badgeText}>{t.type.name}</Text>
            </View>
          ))}
        </View>

        {/* INFO */}
        <View style={styles.infoRow}>
          <Text>Height: {pokemon.height}</Text>
          <Text>Weight: {pokemon.weight}</Text>
        </View>

        {/* STATS */}
        <Text style={styles.sectionTitle}>Stats</Text>
        {pokemon.stats.map((s: any) => (
          <View key={s.stat.name} style={styles.statRow}>
            <Text style={{ textTransform: "capitalize" }}>
              {s.stat.name}
            </Text>
            <Text>{s.base_stat}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  hero: {
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 20,
  },
  heroImage: {
    width: 180,
    height: 180,
  },
  heroName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    textTransform: "capitalize",
  },
  content: {
    backgroundColor: "white",
    flex: 1,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
  },
  typeRow: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: "white",
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    borderBottomWidth: 0.5,
    borderColor: "#ddd",
  },
});