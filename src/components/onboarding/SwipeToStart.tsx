import React from 'react';
import { View, Text, StyleSheet, Dimensions, Animated, PanResponder } from 'react-native';
import { ChevronRight } from 'lucide-react-native';

const { width } = Dimensions.get('window');
const SWIPE_WIDTH = width * 0.8;
const BUTTON_SIZE = 54;
const SWIPE_RANGE = SWIPE_WIDTH - BUTTON_SIZE - 8;

interface SwipeToStartProps {
  onComplete: () => void;
}

export default function SwipeToStart({ onComplete }: SwipeToStartProps) {
  const pan = React.useRef(new Animated.Value(0)).current;

  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dx >= 0 && gestureState.dx <= SWIPE_RANGE) {
          pan.setValue(gestureState.dx);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx >= SWIPE_RANGE * 0.8) {
          Animated.timing(pan, {
            toValue: SWIPE_RANGE,
            duration: 200,
            useNativeDriver: true,
          }).start(() => onComplete());
        } else {
          Animated.spring(pan, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      <View style={styles.track}>
        <Text style={styles.label}>Swipe To Get Started</Text>
        <Animated.View
          style={[
            styles.button,
            { transform: [{ translateX: pan }] },
          ]}
          {...panResponder.panHandlers}
        >
          <View style={styles.iconBox}>
            <ChevronRight size={24} color="#FFFFFF" strokeWidth={3} />
            <ChevronRight size={24} color="#FFFFFF" strokeWidth={3} style={{ marginLeft: -16 }} />
          </View>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: SWIPE_WIDTH,
    height: 64,
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    justifyContent: 'center',
    paddingHorizontal: 4,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  track: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#94A3B8',
    marginLeft: BUTTON_SIZE / 2,
  },
  button: {
    position: 'absolute',
    left: 0,
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    backgroundColor: '#EAB308',
    borderRadius: BUTTON_SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
