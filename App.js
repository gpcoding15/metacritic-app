import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import icon from "./assets/icon.png"

export default function App() {
  return (
    <View style={styles.container}>
      <Image source={{uri: "https://media.traveler.es/photos/6137730486b46eac7cf5a8db/16:9/w_2240,c_limit/118396.jpg"}} style={{width: 215, height: 294}}/>
      <Text>Tenemos aca la app</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8d4b4b',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
