import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  safeAreaContainer: { flex: 1, backgroundColor: '#fff' },
  mainContainer: { flex: 1, padding: 12 },
  paymentContainer: { marginTop: 16 },
  paymentMethod: { fontWeight: '700' },
  title: { fontSize: 20, marginBottom: 12 },
  methodContainer: { flexDirection: 'row', marginTop: 8 },
  pay: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    marginRight: 10,
  },
  active: { backgroundColor: '#e0f7ff' },
  summary: { marginTop: 20 },
  placeBtn: {
    marginTop: 12,
    backgroundColor: '#ff7b00ff',
    padding: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
});

export default styles;