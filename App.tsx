import { CartesianChart, Line } from "victory-native";
import { StyleSheet, View } from "react-native";

const DATA = Array.from({ length: 31 }, (_, i) => ({
  day: i,
  highTmp: 40 + 30 * Math.random(),
}));

export default function App() {
  return (
    <View style={styles.container}>
      <View style={{ width: "100%", height: 500 }}>
        <CartesianChart data={DATA} xKey="day" yKeys={["highTmp"]}>
          {/* 👇 render function exposes various data, such as points. */}
          {({ points }) => (
            // 👇 and we'll use the Line component to render a line path.
            <Line points={points.highTmp} color="red" strokeWidth={3} />
          )}
        </CartesianChart>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
