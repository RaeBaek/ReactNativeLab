import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { AppColors } from '../theme';

const HALF_TURN = 180;
const MAX_RING_DIAMETER = 248;
const STROKE_WIDTH = 8;

function RingHalf({
  color,
  degrees,
  diameter,
  side,
}: {
  color: string;
  degrees: number;
  diameter: number;
  side: 'left' | 'right';
}) {
  if (degrees === 0) {
    return null;
  }

  const radius = diameter / 2;
  const outerClipLeft = side === 'right' ? radius : 0;
  const innerClipLeft = radius - outerClipLeft;

  // Clip a rotating semicircle to the stationary half of the same circle.
  return (
    <View
      style={[
        styles.clip,
        { left: outerClipLeft, width: radius, height: diameter },
      ]}
    >
      <View
        style={[
          styles.layer,
          {
            left: -outerClipLeft,
            width: diameter,
            height: diameter,
            transform: [{ rotate: `${degrees}deg` }],
          },
        ]}
      >
        <View
          style={[
            styles.clip,
            { left: innerClipLeft, width: radius, height: diameter },
          ]}
        >
          <View
            style={[
              styles.layer,
              styles.stroke,
              {
                left: -innerClipLeft,
                width: diameter,
                height: diameter,
                borderRadius: radius,
                borderColor: color,
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
}

export default function FocusTimerRing({
  colors,
  remainingFraction,
  time,
  accessibilityLabel,
}: {
  colors: AppColors;
  remainingFraction: number;
  time: string;
  accessibilityLabel: string;
}) {
  const [diameter, setDiameter] = useState(0);
  const degrees = remainingFraction * 2 * HALF_TURN;

  return (
    <View
      style={styles.container}
      onLayout={({ nativeEvent }) => setDiameter(nativeEvent.layout.width)}
    >
      {diameter > 0 && (
        <View style={[styles.ring, { width: diameter, height: diameter }]}>
          <View
            style={[
              StyleSheet.absoluteFill,
              styles.stroke,
              { borderRadius: diameter / 2, borderColor: colors.track },
            ]}
          />
          <RingHalf
            color={colors.accent}
            degrees={Math.min(degrees, HALF_TURN)}
            diameter={diameter}
            side="right"
          />
          <RingHalf
            color={colors.accent}
            degrees={Math.max(degrees - HALF_TURN, 0)}
            diameter={diameter}
            side="left"
          />
          <Text
            accessibilityRole="timer"
            accessibilityLabel={accessibilityLabel}
            adjustsFontSizeToFit
            numberOfLines={1}
            style={[styles.time, { color: colors.text }]}
          >
            {time}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: MAX_RING_DIAMETER,
  },
  ring: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  layer: {
    position: 'absolute',
    top: 0,
  },
  clip: {
    position: 'absolute',
    top: 0,
    overflow: 'hidden',
  },
  stroke: {
    borderWidth: STROKE_WIDTH,
  },
  time: {
    maxWidth: '80%',
    fontSize: 56,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
    textAlign: 'center',
  },
});
