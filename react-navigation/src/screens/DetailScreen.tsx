import { StyleSheet, Text, View,Button } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'



const DetailScreen = ({route}: any) => {
    const navigation = useNavigation<any>()
    const { username } = route.params;
  return (
    <View>
      <Text>{username}</Text>
      <Button title='GoBack' onPress={() => navigation.goBack()}></Button>
    </View>
  )
}

export default DetailScreen

const styles = StyleSheet.create({})