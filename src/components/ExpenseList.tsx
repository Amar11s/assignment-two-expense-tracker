import React from "react";
import { FlatList, Text, StyleSheet, View, TouchableOpacity } from "react-native";
import { Expense } from "../database/types";

type Props = {
  data: Expense[];
  onDelete: (id: number) => void;
};

const ExpenseList: React.FC<Props> = ({ data, onDelete }) => {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id?.toString() || ""}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text style={styles.item}>
            {item.category} - ₹{item.amount} ({item.created_at})
          </Text>
          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => item.id && onDelete(item.id)}
          >
            <Text style={{ color: "#fff" }}>Delete</Text>
          </TouchableOpacity>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 8, borderBottomWidth: 1, borderColor: "#eee" },
  item: { fontSize: 16, flex: 1 },
  deleteBtn: { backgroundColor: "red", paddingHorizontal: 12, paddingVertical: 4, borderRadius: 6, marginLeft: 8 },
});

export default ExpenseList;
