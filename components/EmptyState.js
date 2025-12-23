import { StyleSheet, Text, View } from 'react-native';

const EmptyState = () => (
  <View style={styles.container}>
    <Text style={styles.text}>No tasks yet! 🎉</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 50,
  },
  text: {
    fontSize: 18,
    color: '#888',
  },
});

export default EmptyState;
