import { StyleSheet } from "react-native";

const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    backgroundColor: "#D4D8DD", 
    justifyContent: "center",
  },
  header: {
    marginBottom: 24,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 24, 
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  label: {
    marginTop: 12,
    marginBottom: 4, 
    fontSize: 12,
    fontWeight: "600",
    color: "#007BFF",
    letterSpacing: 0.5,
  },
  divider: {
    height: 1, 
    backgroundColor: "#007BFF", 
    marginTop: 4,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "left",
    marginBottom: 8,
    color: "#007BFF",
  },
  subtitle: {
    fontSize: 16,
    color: "#404247",
    textAlign: "left",
  },
  input: {
    fontSize: 14, 
    color: "#007BFF",
    paddingVertical: 6,
    paddingHorizontal: 0,
  },
  button: {
    backgroundColor: "#007BFF",
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 16, 
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default globalStyles;