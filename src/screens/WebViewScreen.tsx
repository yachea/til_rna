import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const WebViewScreen = () => {
  return (
    <SafeAreaView style={style.container}>
      <View>
        <Text>Web View Screen</Text>
      </View>
    </SafeAreaView>
  );
};

// css
const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'orange',
  },
});

export default WebViewScreen;
