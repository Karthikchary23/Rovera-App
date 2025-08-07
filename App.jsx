import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  useWindowDimensions,
  Image,
  Text,
  TouchableOpacity,
} from 'react-native';

export default function CarControls() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  const [isStarted, setIsStarted] = useState(false);

  const toggleStartStop = () => {
    setIsStarted(!isStarted);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.camera}>
        
      </View>

      {isLandscape && (
        <>
         
          <View style={styles.navBar}>
            <Image source={require('./Images/Logo.jpg')} style={[styles.logo]} />
            <View style={styles.roverStatus}>
              <Image source={require('./Images/battery.png')} style={styles.batteryIcon} />
              
            </View>
          </View>

          
          <View style={styles.overlayLeft}>
            <TouchableOpacity style={styles.buttonWrapper}>
              <Image source={require('./Images/left.png')} style={styles.icon} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonWrapper}>
              <Image source={require('./Images/right.png')} style={styles.icon} />
            </TouchableOpacity>
          </View>

          <Text style={styles.noCameraText}>Camera not found</Text>

          <View style={styles.overlayRight}>
            <TouchableOpacity style={styles.buttonWrapper}>
              <Image source={require('./Images/forward.png')} style={styles.icon} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonWrapper}>
              <Image source={require('./Images/reverse.png')} style={styles.icon} />
            </TouchableOpacity>
          </View>

          
          <TouchableOpacity
            style={styles.startStopFloating}
            onPress={toggleStartStop}
          >
            <Image
              source={
                isStarted
                  ? require('./Images/stop.png') 
                  : require('./Images/start.png') 
              }
              style={styles.startStopIcon}
            />
          </TouchableOpacity>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'black',
  },
  navBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

  },
logo: {
  width: 60, 
  height: 60,
  borderRadius: 50, 
  resizeMode: 'contain',
},

  roverStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  batteryIcon: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  signalIcon: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
  overlayLeft: {
    position: 'absolute',
    left: 0,
    top:'60%',
    bottom: '20%',
    width: '40%',
    paddingVertical: 20,
    paddingHorizontal: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderTopRightRadius: 30,
    borderBottomRightRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  overlayRight: {
    position: 'absolute',
    right: 0,
    top:'45%',
    bottom: '20%',
    width: '40%',
    paddingVertical: 20,
    paddingHorizontal: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderTopLeftRadius: 30,
    borderBottomLeftRadius: 30,
    flexDirection: 'column',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  buttonWrapper: {
    backgroundColor: 'white',
    borderRadius: 100,
    width: 80,
    height: 80,
    opacity: 0.3,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
  },
  icon: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  startStopFloating: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  startStopIcon: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
  },
  noCameraText: {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: [{ translateX: -100 }, { translateY: -10 }],
  color: 'white',
  fontSize: 20,
  fontWeight: 'bold',
},

});
