import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  Text,
  View,
  Image,
  StyleSheet,
  Pressable,
  FlatList,
  ActivityIndicator,
  TextInput,
} from "react-native";

interface Pokemon {
  id: number;
  name: string;
  image: string;
  types: PokemonType[];
}

interface PokemonType {
  type: {
    name: string;
  };
}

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

const addOpacity = (hex: string, opacity: number) => {
  return hex + Math.floor(opacity * 255).toString(16);
};

export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchPokemons();
  }, []);

  async function fetchPokemons() {
    if (loading) return;

    setLoading(true);

    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=10&offset=${offset}`
      );
      const data = await response.json();

      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            id: details.id,
            name: pokemon.name,
            image: details.sprites.front_default,
            types: details.types,
          };
        })
      );

      // Append new Pokemons while preventing duplicates
      setPokemons((prev) => {
        const merged = [...prev, ...detailedPokemons];
        const unique = merged.filter(
          (p, index, self) => index === self.findIndex((x) => x.id === p.id)
        );
        return unique;
      });

      setOffset((prev) => prev + 10);
    } catch (e) {
      console.log(e);
    }

    setLoading(false);
  }

  // Filtered list based on search query
  const filteredPokemons = pokemons.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }: { item: Pokemon }) => {
    const mainType = item.types[0].type.name;
    const bgColor = colorsByType[mainType];

    return (
      <Link
        href={{ pathname: "/details", params: { name: item.name } }}
        asChild
      >
        <Pressable style={styles.card}>
          <View
            style={[styles.imageContainer, { backgroundColor: addOpacity(bgColor, 0.2) }]}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
          </View>

          <View style={styles.cardContent}>
            <Text style={styles.name}>{item.name}</Text>
            <View style={[styles.badge, { backgroundColor: bgColor }]}>
              <Text style={styles.badgeText}>{mainType}</Text>
            </View>
          </View>
        </Pressable>
      </Link>
    );
  };

  return (
    <FlatList
      data={filteredPokemons}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      numColumns={2}
      columnWrapperStyle={{ justifyContent: "space-between" }}
      contentContainerStyle={styles.container}
      onEndReached={fetchPokemons}
      onEndReachedThreshold={0.5}
      ListFooterComponent={loading ? <ActivityIndicator size="large" /> : null}
      ListHeaderComponent={
        <TextInput
          style={styles.searchInput}
          placeholder="Search Pokémon..."
          value={search}
          onChangeText={setSearch}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    paddingBottom: 50,
  },

  searchInput: {
    backgroundColor: "#f0f0f0",
    padding: 10,
    borderRadius: 12,
    marginBottom: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#000",
  },

  card: {
    width: "48%",
    borderRadius: 20,
    backgroundColor: "white",
    overflow: "hidden",
    marginBottom: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  imageContainer: {
    height: 120,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: 100,
    height: 100,
  },

  cardContent: {
    padding: 12,
    alignItems: "center",
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
    textTransform: "capitalize",
  },

  badge: {
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  badgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "capitalize",
  },
});