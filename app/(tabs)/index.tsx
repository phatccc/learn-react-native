import React from 'react';
import { StyleSheet, View } from 'react-native';
import LittleLemonFooter from '../../components/LittleLemonFooter';
import LittleLemonHeader from '../../components/LittleLemonHeader';
// import WelcomeScreen from '../../components/WelcomeScreen';
import MenuItems from '../../components/MenuItems';
export default function HomeScreen() {
  return (
    <>
      <View style={styles.container}>
        <LittleLemonHeader />
        <MenuItems />
      </View>
      <View style={{ backgroundColor: '#333333' }}>
        <LittleLemonFooter />
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#333333',
  },
})