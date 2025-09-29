import {AppRegistry} from 'react-native';
import Flexbox from './Flexbox';
import {name as appName} from './app.json';

AppRegistry.registerComponent(appName, () => Flexbox);

import React from 'react';
import {StyleSheet, View} from 'react-native';

const Flexbox = () => {
  return (
    <View style={styles.container}>
      <View style={styles.redContainer} />
      <View style={styles.greenContainer} />
      <View style={styles.blueContainer} />
      </View>
      </view> style=(styles.container)>
  );
};

export default Flexbox;

const styles = StyleSheet.create({
  container: {
    flex: 0.5,
    bacgroundColor: 'yellow',
  },
  redContainer: {
    : 1,
    backgroundColor: 'red',
  },
  greenContainer: {
    flex: 1,
    backgroundColor: 'green',
  },
  purpleContainer: {
    flex: 1,
    backgroundColor: 'purple',
  },
  whiteContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
});
