
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
} from "react-native";

export default function App() {
  const [menu, setMenu] = useState([]);
  const [randomItem, setRandomItem] = useState(null);
  const [loading, setLoading] = useState(false);

  // 👇 Change this if you're using emulator or real device
  const BASE_URL = "http://192.168.0.120:3000"; // Android emulator
  // const BASE_URL = "http://localhost:3000"; // iOS simulator
  // const BASE_URL = "http://192.168.0.120:3000"; // Physical device (replace with your local IP)

  const fetchFullMenu = async () => {
    setLoading(true);
    setRandomItem(null);
    try {
      const res = await fetch(`${BASE_URL}/menu`);
      const json = await res.json();
      if (json.success) setMenu(json.data);
    } catch (error) {
      alert("Failed to fetch full menu ❌");
    } finally {
      setLoading(false);
    }
  };

  const fetchRandomItem = async () => {
    setLoading(true);
    setMenu([]);
    try {
      const res = await fetch(`${BASE_URL}/menu/random`);
      const json = await res.json();
      if (json.success) setRandomItem(json.data);
    } catch (error) {
      alert("Failed to fetch random item ❌");
    } finally {
      setLoading(false);
    }
  };

  const renderMenuItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.itemName}>{item.name}</Text>
      <Text style={styles.itemCategory}>{item.category}</Text>
      <Text style={styles.itemPrice}>Rs. {Number(item.price).toFixed(2)}</Text>
      <Text style={[styles.stock, { color: item.inStock ? "#3CB371" : "#E74C3C" }]}>
        {item.inStock ? "In Stock" : "Out of Stock"}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#4B2E05" barStyle="light-content" />
      <Text style={styles.title}>☕ Coffee Shop Menu</Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={[styles.button, { backgroundColor: "#6F4E37" }]} onPress={fetchFullMenu}>
          <Text style={styles.buttonText}>Full Menu</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, { backgroundColor: "#D4A373" }]} onPress={fetchRandomItem}>
          <Text style={styles.buttonText}>Surprise Me 🎲</Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" color="#6F4E37" style={{ marginTop: 40 }} />}

      {randomItem && !loading && (
        <View style={styles.randomCard}>
          <Text style={styles.randomTitle}>Today's Surprise!</Text>
          <Text style={styles.randomName}>{randomItem.name}</Text>
          <Text style={styles.randomCategory}>{randomItem.category}</Text>
          <Text style={styles.randomPrice}>Rs. {Number(randomItem.price).toFixed(2)}</Text>
        </View>
      )}

      {menu.length > 0 && !loading && (
        <FlatList
          data={menu}
          keyExtractor={(item) => item._id}
          renderItem={renderMenuItem}
          contentContainerStyle={{ paddingBottom: 100 }}
          style={{ marginTop: 20, width: "100%" }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF3E0",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#4B2E05",
    marginTop: 20,
    marginBottom: 10,
  },
  buttonRow: {
    flexDirection: "row",
    marginVertical: 20,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginHorizontal: 8,
    elevation: 3,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  card: {
    backgroundColor: "#FFF",
    padding: 15,
    marginVertical: 6,
    marginHorizontal: 5,
    borderRadius: 10,
    elevation: 3,
  },
  itemName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4B2E05",
  },
  itemCategory: {
    fontSize: 14,
    color: "#7E675E",
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 16,
    color: "#D2691E",
    fontWeight: "600",
  },
  stock: {
    marginTop: 4,
    fontWeight: "600",
  },
  randomCard: {
    backgroundColor: "#FFF8DC",
    padding: 20,
    borderRadius: 15,
    marginVertical: 20,
    alignItems: "center",
    elevation: 4,
    width: "95%",
  },
  randomTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#6F4E37",
  },
  randomName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#4B2E05",
    marginTop: 5,
  },
  randomCategory: {
    color: "#7E675E",
    fontSize: 16,
    marginVertical: 3,
  },
  randomPrice: {
    fontSize: 18,
    color: "#C67C48",
    fontWeight: "700",
    marginTop: 5,
  },
});
