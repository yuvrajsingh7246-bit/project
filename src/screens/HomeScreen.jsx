import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import CreateScreen from "./CreateScreen";
import Allitems from "./Allitems";

const HomeScreen = () => {
  const [view, setView] = useState(0);

  const [data, setData] = useState([
    { id: 1, name: "wheat", stock: 5, unit: "kg" },
    { id: 2, name: "rice", stock: 15, unit: "kg" },
    { id: 3, name: "basmati rice", stock: 50, unit: "kg" },
    { id: 4, name: "pulse", stock: 25, unit: "kg" },
    { id: 5, name: "corn", stock: 35, unit: "kg" },
    { id: 6, name: "flour", stock: 10, unit: "kg" },
    { id: 7, name: "sugar", stock: 26, unit: "kg" },
  ]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>

      <View style={styles.buttonContainer}>
        <Pressable
          style={[
            styles.button,
            view === 0 && { backgroundColor: "#72C37A" },
          ]}
          onPress={() => setView(0)}
        >
          <Text
            style={[
              styles.btnText,
              view === 0 && { color: "white" },
            ]}
          >
            All Items
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.button,
            view === 1 && { backgroundColor: "#72C37A" },
          ]}
          onPress={() => setView(1)}
        >
          <Text
            style={[
              styles.btnText,
              view === 1 && { color: "white" },
            ]}
          >
            Low Stock
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.button,
            view === 2 && { backgroundColor: "#72C37A" },
          ]}
          onPress={() => setView(2)}
        >
          <Text
            style={[
              styles.btnText,
              view === 2 && { color: "white" },
            ]}
          >
            Create
          </Text>
        </Pressable>
      </View>

      {view === 0 && <Allitems data={data} />}

      {view === 1 && (
        <Allitems data={data.filter((item) => item.stock < 20)} />
      )}

      {view === 2 && (
        <CreateScreen data={data} setData={setData} />
      )}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: "4%",
    backgroundColor: "#FFFFFF",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },

  buttonContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },

  button: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "#72C37A",
  },

  btnText: {
    color: "#72C37A",
    fontWeight: "400",
    fontSize: 16,
  },
});