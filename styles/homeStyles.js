// home.styles.js
import { StyleSheet } from "react-native";

export const createHomeStyles = () =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#f9f9f9", // light background
      padding: 20,
    },
    header: {
      fontSize: 28,
      fontWeight: "bold",
      color: "#333",
      marginBottom: 20,
      textAlign: "center",
    },
    todoList: {
      flex: 1,
      marginTop: 10,
    },
    todoItem: {
      backgroundColor: "#fff",
      padding: 15,
      borderRadius: 10,
      marginBottom: 10,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    todoText: {
      fontSize: 16,
      color: "#333",
      flexShrink: 1,
    },
    todoCompleted: {
      textDecorationLine: "line-through",
      color: "#999",
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 10,
    },
    input: {
      flex: 1,
      backgroundColor: "#fff",
      padding: 15,
      borderRadius: 10,
      fontSize: 16,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    addButton: {
      backgroundColor: "#4CAF50",
      paddingVertical: 15,
      paddingHorizontal: 20,
      borderRadius: 10,
      marginLeft: 10,
    },
    addButtonText: {
      color: "#fff",
      fontWeight: "bold",
      fontSize: 16,
    },
    emptyState: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    emptyText: {
      fontSize: 18,
      color: "#999",
      textAlign: "center",
    },
  });
