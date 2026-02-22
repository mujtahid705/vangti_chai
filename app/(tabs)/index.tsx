import React, { useState } from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Notes = [500, 100, 50, 20, 10, 5, 2, 1];

export default function HomeScreen() {
  const [amount, setAmount] = useState("0");
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  // Calculate change breakdown
  const calculateChange = (total: number) => {
    const change: { [key: number]: number } = {};
    let remaining = total;

    Notes.forEach((note) => {
      change[note] = Math.floor(remaining / note);
      remaining = remaining % note;
    });

    return change;
  };

  const change = calculateChange(parseInt(amount) || 0);

  // Input handlers
  const handleDigitPress = (digit: string) => {
    setAmount((prev) => {
      const newAmount = prev === "0" ? digit : prev + digit;
      return newAmount;
    });
  };

  const handleClear = () => {
    setAmount("0");
  };

  // UI Components
  const renderButton = (label: string, onPress: () => void, style?: any) => (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );

  const renderKeypad = () => {
    if (isLandscape) {
      return (
        <View style={styles.keypadContainer}>
          <View style={styles.keypadRow}>
            {renderButton("1", () => handleDigitPress("1"))}
            {renderButton("2", () => handleDigitPress("2"))}
            {renderButton("3", () => handleDigitPress("3"))}
            {renderButton("4", () => handleDigitPress("4"))}
          </View>
          <View style={styles.keypadRow}>
            {renderButton("5", () => handleDigitPress("5"))}
            {renderButton("6", () => handleDigitPress("6"))}
            {renderButton("7", () => handleDigitPress("7"))}
            {renderButton("8", () => handleDigitPress("8"))}
          </View>
          <View style={styles.keypadRow}>
            {renderButton("9", () => handleDigitPress("9"))}
            {renderButton("0", () => handleDigitPress("0"))}
            {renderButton("CLEAR", handleClear, styles.clearButtonLandscape)}
          </View>
        </View>
      );
    }

    return (
      <View style={styles.keypadContainer}>
        <View style={styles.keypadRow}>
          {renderButton("1", () => handleDigitPress("1"))}
          {renderButton("2", () => handleDigitPress("2"))}
          {renderButton("3", () => handleDigitPress("3"))}
        </View>
        <View style={styles.keypadRow}>
          {renderButton("4", () => handleDigitPress("4"))}
          {renderButton("5", () => handleDigitPress("5"))}
          {renderButton("6", () => handleDigitPress("6"))}
        </View>
        <View style={styles.keypadRow}>
          {renderButton("7", () => handleDigitPress("7"))}
          {renderButton("8", () => handleDigitPress("8"))}
          {renderButton("9", () => handleDigitPress("9"))}
        </View>
        <View style={styles.keypadRow}>
          {renderButton("0", () => handleDigitPress("0"))}
          {renderButton("CLEAR", handleClear, styles.clearButton)}
        </View>
      </View>
    );
  };

  const renderChangeTable = () => {
    if (isLandscape) {
      const leftColumn = Notes.slice(0, 4);
      const rightColumn = Notes.slice(4, 8);

      return (
        <View style={styles.changeContainerLandscape}>
          <View style={styles.changeColumn}>
            {leftColumn.map((note) => (
              <View key={note} style={styles.changeRow}>
                <Text style={styles.changeLabel}>{note}:</Text>
                <Text style={styles.changeValue}>{change[note]}</Text>
              </View>
            ))}
          </View>
          <View style={styles.changeColumn}>
            {rightColumn.map((note) => (
              <View key={note} style={styles.changeRow}>
                <Text style={styles.changeLabel}>{note}:</Text>
                <Text style={styles.changeValue}>{change[note]}</Text>
              </View>
            ))}
          </View>
        </View>
      );
    }

    return (
      <View style={styles.changeContainer}>
        {Notes.map((note) => (
          <View key={note} style={styles.changeRow}>
            <Text style={styles.changeLabel}>{note}:</Text>
            <Text style={styles.changeValue}>{change[note]}</Text>
          </View>
        ))}
      </View>
    );
  };

  // Main Layout
  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar barStyle="light-content" backgroundColor="#009688" />

      <View style={[styles.header, isLandscape && styles.headerLandscape]}>
        <Text style={styles.headerTitle}>VangtiChai</Text>
      </View>

      <View
        style={[
          styles.amountContainer,
          isLandscape && styles.amountContainerLandscape,
        ]}
      >
        <Text style={styles.amountLabel}>Taka: {amount}</Text>
      </View>

      <View
        style={[styles.mainContent, isLandscape && styles.mainContentLandscape]}
      >
        <View
          style={[
            styles.changeWrapper,
            isLandscape && styles.changeWrapperLandscape,
          ]}
        >
          {renderChangeTable()}
        </View>
        <View
          style={[
            styles.keypadWrapper,
            isLandscape && styles.keypadWrapperLandscape,
          ]}
        >
          {renderKeypad()}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    backgroundColor: "#009688",
    padding: 16,
    alignItems: "center",
  },
  headerLandscape: {
    padding: 8,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  amountContainer: {
    backgroundColor: "#f5f5f5",
    padding: 20,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  amountContainerLandscape: {
    padding: 10,
  },
  amountLabel: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  mainContent: {
    flex: 1,
    flexDirection: "row",
    padding: 8,
  },
  mainContentLandscape: {
    padding: 4,
    flexDirection: "row",
  },

  changeWrapper: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  changeWrapperLandscape: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  keypadWrapper: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  keypadWrapperLandscape: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 8,
  },

  changeContainer: {
    justifyContent: "center",
  },
  changeContainerLandscape: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  changeColumn: {
    paddingHorizontal: 12,
  },
  changeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    paddingHorizontal: 8,
    marginVertical: 1,
    minWidth: 100,
  },
  changeLabel: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  changeValue: {
    fontSize: 16,
    color: "#333",
    fontWeight: "bold",
    marginLeft: 8,
  },

  keypadContainer: {
    justifyContent: "center",
  },
  keypadRow: {
    flexDirection: "row",
    marginBottom: 4,
  },
  button: {
    flex: 1,
    aspectRatio: 1,
    maxHeight: 100,
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
    margin: 4,
    borderRadius: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  clearButton: {
    flex: 1,
    aspectRatio: 1,
  },
  clearButtonLandscape: {
    flex: 2,
    aspectRatio: 2,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
  },
});
