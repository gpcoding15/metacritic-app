import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Button } from 'react-native';
import icon from "./assets/icon.png"

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Image source={{uri: "https://media.traveler.es/photos/6137730486b46eac7cf5a8db/16:9/w_2240,c_limit/118396.jpg"}} style={{width: 215, height: 294}}/>
      <Text style={{color: "white"}}>Tenemos aca la app</Text>
      <Button title='Pulsa aca' onPress={()=> alert("Hola")}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
