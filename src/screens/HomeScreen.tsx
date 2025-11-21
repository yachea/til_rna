import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = () => {
  return (
    <SafeAreaView style={style.container}>
      <View style={style.title}>
        <Text style={style.text}>Home Screen</Text>
      </View>
    </SafeAreaView>
  );
};

// css
const style = StyleSheet.create({
  container: {
    backgroundColor: 'yellowgreen',
    flex: 1,
  },
  title: {
    backgroundColor: 'orange',
    flex: 0.5,
  },
  text: {
    backgroundColor: 'yellow',
  },
});

export default HomeScreen;
