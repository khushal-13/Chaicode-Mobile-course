import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'

const ProfileDetailPage = () => {
    const { id } = useLocalSearchParams()
  return (
    <View>
      <Text>ProfileDetailPage: </Text>
    </View>
  )
}

export default ProfileDetailPage

const styles = StyleSheet.create({})