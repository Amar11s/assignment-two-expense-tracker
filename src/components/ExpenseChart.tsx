import React from "react";
import { Dimensions, View, StyleSheet } from "react-native";
import { PieChart } from "react-native-chart-kit";
import { ExpenseByCategory } from "../database/types";

const screenWidth = Dimensions.get("window").width;

type Props = { data: ExpenseByCategory[] };

const ExpenseChart: React.FC<Props> = ({ data }) => {
  const chartData = data.map((r, i) => ({
    name: r.category,
    population: r.total,
    color: ["#f39c12", "#e74c3c", "#3498db", "#2ecc71", "#9b59b6"][i % 5],
    legendFontColor: "#333",
    legendFontSize: 14,
  }));

  return (
    <View style={styles.container}>
      <PieChart
        data={chartData}
        width={screenWidth - 32}
        height={220}
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#fff",
          backgroundGradientTo: "#fff",
          color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="15"
        absolute
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
});

export default ExpenseChart;
