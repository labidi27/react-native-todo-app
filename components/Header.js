import { StyleSheet, Text, View } from 'react-native';

const Header = () => (
  <View style={styles.container}>
    <Text style={styles.title}>📝 My To-Do List</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#6200EE',
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default Header;
