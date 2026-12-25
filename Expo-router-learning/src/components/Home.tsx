import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router';

const Home = () => {
   return (
      <View style={styles.container}>
        <Text>Edit src/app/index.tsx to edit this screen.</Text>
        <Link href={"/About"}> Go to about page</Link>
        <Link href={"/Profile/index"}> Go to Profile page</Link>
        <Link href={"/Profile/1234"}> Go to Profile Detail page</Link>
      </View>
    );
}

export default Home

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});