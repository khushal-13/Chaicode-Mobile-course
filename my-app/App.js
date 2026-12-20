import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import {SafeAreaView} from "react-native-safe-area-context";

export default function App() {

  const handleSignin = () => {

  }

  return (
    <SafeAreaView>
      <View style={{alignItems:"center", marginTop: 80}}>
        <Image source={require('./assets/medical.png')} style={{width:60,height:60}}/>
        <Text style={{fontSize:30,fontWeight:'bold', paddingTop:20}}>Sign-In</Text>
      <Text style={{paddingTop:10, color:"gray"}}>Let's experience the joy of telecare AI.</Text>
      </View>

      <View>
        <Text>Email</Text>
        <TextInput placeholder='Enter Email'/>  
      </View>
       
      <View>
        <Text>Password</Text>
         <TextInput placeholder='Enter Password'/>
      </View>
      
      <Pressable onPress={handleSignin}> Sign-In </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
