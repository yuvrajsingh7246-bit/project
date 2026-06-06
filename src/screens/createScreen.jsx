import React, { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  FlatList,
  TextInput,
} from "react-native";

const CreateScreen = ({ data, setData }) => {
  const [itemName, setItemName] = useState("");
  const [stockAmount, setStockAmount] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [editItemId, setEditItemId] = useState(null);

  const addItemHandler = () => {
    const newItem = {
      id: Date.now().toString(),
      name: itemName,
      stock: Number(stockAmount),
    };

    setData([...data, newItem]);
    setItemName("");
    setStockAmount("");
  };

  const deleteItemHandler = (id) => {
    setData(data.filter((item) => item.id !== id));
  };

  const editItemHandler = (item) => {
    setIsEdit(true);
    setItemName(item.name);
    setStockAmount(item.stock.toString());
    setEditItemId(item.id);
  };

  const updateItemHandler = () => {
    setData(
      data.map((item) =>
        item.id === editItemId
          ? {
            ...item,
            name: itemName,
            stock: Number(stockAmount),
          }
          : item
      )
    );

    setItemName("");
    setStockAmount("");
    setEditItemId(null);
    setIsEdit(false);
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter item name..."
        placeholderTextColor="#999"
        style={styles.input}
        value={itemName}
        onChangeText={setItemName}
      />

      <TextInput
        placeholder="Enter stock amount..."
        placeholderTextColor="#999"
        style={styles.input}
        value={stockAmount}
        keyboardType="numeric"
        onChangeText={setStockAmount}
      />

      <Pressable
        style={styles.addButton}
        onPress={isEdit ? updateItemHandler : addItemHandler}
      >
        <Text style={styles.btnText}>
          {isEdit ? "Update Item" : "Add Item"}
        </Text>
      </Pressable>

      <View style={{ marginTop: 10 }}>
        <View style={styles.headingContainer}>
          <Text style={styles.headingText}>ALL ITEMS IN STOCK</Text>
        </View>

        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: 10 }}
          renderItem={({ item }) => (
            <View
              style={[
                styles.itemContainer,
                {
                  backgroundColor:
                    item.stock < 20 ? "#FFCCCC" : "#72C37AFF",
                },
              ]}
            >
              <Text style={styles.itemText}>{item.name}</Text>

              <View style={{ flexDirection: "row", gap: 20 }}>
                <Text style={styles.itemText}>{item.stock}</Text>

                <Pressable onPress={() => editItemHandler(item)}>
                  <Text style={styles.itemText}>Edit</Text>
                </Pressable>

                <Pressable onPress={() => deleteItemHandler(item.id)}>
                  <Text style={styles.itemText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default CreateScreen;

const styles = StyleSheet.create({
  container: {
    paddingVertical: "4%",
    gap: 10,
  },

  input: {
    borderWidth: 1.5,
    borderColor: "#72C37AFF",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
  },

  addButton: {
    borderWidth: 1.5,
    borderColor: "#CABFEEFF",
    backgroundColor: "#72C37AFF",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
    justifyContent: "center",
    alignItems: "center",
  },

  btnText: {
    color: "white",
    fontWeight: "500",
    fontSize: 15,
  },

  headingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  headingText: {
    fontWeight: "500",
    fontSize: 14,
    marginVertical: 10,
  },

  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
  },

  itemText: {
    fontWeight: "500",
    fontSize: 15,
  },
});