// App.js
import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, StatusBar, Dimensions } from 'react-native';
import Orientation from 'react-native-orientation-locker';

export default function App() {
  React.useEffect(() => {
    Orientation.lockToLandscape(); // Lock orientation to landscape
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {/* Navigation Bar */}
      <View style={styles.navBar}>
        <Image source={require('./Images/Logo.jpg')} style={styles.logo} />
        <View style={styles.navButtons}>
          <TouchableOpacity style={styles.navButton}>
            <Image source={require('./Images/home.png')} style={styles.icon} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navButton}>
            <Image source={require('./Images/settings.png')} style={styles.icon} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Joystick Panel */}
      <View style={styles.joystickPanel}>
        <View style={styles.buttonGroup}>
          <TouchableOpacity style={styles.buttonWrapper}>
            <Image source={require('./Images/up.png')} style={styles.button} />
          </TouchableOpacity>

          <View style={styles.horizontalRow}>
            <TouchableOpacity style={styles.buttonWrapper}>
              <Image source={require('./Images/left.png')} style={styles.button} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonWrapper}>
              <Image source={require('./Images/center.png')} style={styles.button} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonWrapper}>
              <Image source={require('./Images/right.png')} style={styles.button} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.buttonWrapper}>
            <Image source={require('./Images/down.png')} style={styles.button} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101010',
  },
  navBar: {
    height: 60,
    width: '100%',
    backgroundColor: '#1a1a1a',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
  },
  logo: {
    height: 40,
    width: 40,
    borderRadius: 20,
  },
  navButtons: {
    flexDirection: 'row',
    gap: 20,
  },
  navButton: {
    padding: 5,
    borderRadius: 12,
    backgroundColor: '#2a2a2a',
  },
  icon: {
    width: 28,
    height: 28,
  },
  joystickPanel: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonGroup: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  horizontalRow: {
    flexDirection: 'row',
    gap: 30,
  },
  buttonWrapper: {
    backgroundColor: '#333',
    padding: 10,
    borderRadius: 50,
    elevation: 5,
  },
  button: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
});
