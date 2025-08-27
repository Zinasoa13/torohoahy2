
import { useRef, useEffect } from "react"
import { View, Animated, Dimensions, StyleSheet } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import { useTheme } from "../contexts/ThemeContext"

const { width, height } = Dimensions.get("window")

export const FloatingElements: React.FC = () => {
  const { isDark } = useTheme()

  const float1 = useRef(new Animated.Value(0)).current
  const float2 = useRef(new Animated.Value(0)).current
  const float3 = useRef(new Animated.Value(0)).current
  const float4 = useRef(new Animated.Value(0)).current
  const float5 = useRef(new Animated.Value(0)).current
  const rotate1 = useRef(new Animated.Value(0)).current
  const rotate2 = useRef(new Animated.Value(0)).current
  const rotate3 = useRef(new Animated.Value(0)).current
  const scale1 = useRef(new Animated.Value(1)).current
  const scale2 = useRef(new Animated.Value(1)).current
  const opacity1 = useRef(new Animated.Value(0.3)).current
  const opacity2 = useRef(new Animated.Value(0.2)).current
  const opacity3 = useRef(new Animated.Value(0.4)).current
  const pulse1 = useRef(new Animated.Value(1)).current
  const pulse2 = useRef(new Animated.Value(1)).current

  useEffect(() => {
    const floatAnimation1 = Animated.loop(
      Animated.sequence([
        Animated.timing(float1, { toValue: 1, duration: 3000, useNativeDriver: true }),
        Animated.timing(float1, { toValue: 0, duration: 3000, useNativeDriver: true }),
      ]),
    )

    const floatAnimation2 = Animated.loop(
      Animated.sequence([
        Animated.timing(float2, { toValue: 1, duration: 4500, useNativeDriver: true }),
        Animated.timing(float2, { toValue: 0, duration: 4500, useNativeDriver: true }),
      ]),
    )

    const floatAnimation3 = Animated.loop(
      Animated.sequence([
        Animated.timing(float3, { toValue: 1, duration: 5500, useNativeDriver: true }),
        Animated.timing(float3, { toValue: 0, duration: 5500, useNativeDriver: true }),
      ]),
    )

    const floatAnimation4 = Animated.loop(
      Animated.sequence([
        Animated.timing(float4, { toValue: 1, duration: 6000, useNativeDriver: true }),
        Animated.timing(float4, { toValue: 0, duration: 6000, useNativeDriver: true }),
      ]),
    )

    const floatAnimation5 = Animated.loop(
      Animated.sequence([
        Animated.timing(float5, { toValue: 1, duration: 7000, useNativeDriver: true }),
        Animated.timing(float5, { toValue: 0, duration: 7000, useNativeDriver: true }),
      ]),
    )

    const rotateAnimation1 = Animated.loop(
      Animated.timing(rotate1, { toValue: 1, duration: 12000, useNativeDriver: true }),
    )

    const rotateAnimation2 = Animated.loop(
      Animated.timing(rotate2, { toValue: 1, duration: 18000, useNativeDriver: true }),
    )

    const rotateAnimation3 = Animated.loop(
      Animated.timing(rotate3, { toValue: 1, duration: 25000, useNativeDriver: true }),
    )

    const scaleAnimation1 = Animated.loop(
      Animated.sequence([
        Animated.timing(scale1, { toValue: 1.3, duration: 2500, useNativeDriver: true }),
        Animated.timing(scale1, { toValue: 0.8, duration: 2500, useNativeDriver: true }),
      ]),
    )

    const scaleAnimation2 = Animated.loop(
      Animated.sequence([
        Animated.timing(scale2, { toValue: 1.5, duration: 3500, useNativeDriver: true }),
        Animated.timing(scale2, { toValue: 0.7, duration: 3500, useNativeDriver: true }),
      ]),
    )

    const opacityAnimation1 = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity1, { toValue: 0.8, duration: 2000, useNativeDriver: true }),
        Animated.timing(opacity1, { toValue: 0.1, duration: 2000, useNativeDriver: true }),
      ]),
    )

    const opacityAnimation2 = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity2, { toValue: 0.6, duration: 3500, useNativeDriver: true }),
        Animated.timing(opacity2, { toValue: 0.05, duration: 3500, useNativeDriver: true }),
      ]),
    )

    const opacityAnimation3 = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity3, { toValue: 0.7, duration: 4000, useNativeDriver: true }),
        Animated.timing(opacity3, { toValue: 0.15, duration: 4000, useNativeDriver: true }),
      ]),
    )

    const pulseAnimation1 = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse1, { toValue: 1.2, duration: 1500, useNativeDriver: true }),
        Animated.timing(pulse1, { toValue: 1, duration: 1500, useNativeDriver: true }),
      ]),
    )

    const pulseAnimation2 = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse2, { toValue: 1.4, duration: 2000, useNativeDriver: true }),
        Animated.timing(pulse2, { toValue: 1, duration: 2000, useNativeDriver: true }),
      ]),
    )

    // Start all animations
    floatAnimation1.start()
    floatAnimation2.start()
    floatAnimation3.start()
    floatAnimation4.start()
    floatAnimation5.start()
    rotateAnimation1.start()
    rotateAnimation2.start()
    rotateAnimation3.start()
    scaleAnimation1.start()
    scaleAnimation2.start()
    opacityAnimation1.start()
    opacityAnimation2.start()
    opacityAnimation3.start()
    pulseAnimation1.start()
    pulseAnimation2.start()

    return () => {
      floatAnimation1.stop()
      floatAnimation2.stop()
      floatAnimation3.stop()
      floatAnimation4.stop()
      floatAnimation5.stop()
      rotateAnimation1.stop()
      rotateAnimation2.stop()
      rotateAnimation3.stop()
      scaleAnimation1.stop()
      scaleAnimation2.stop()
      opacityAnimation1.stop()
      opacityAnimation2.stop()
      opacityAnimation3.stop()
      pulseAnimation1.stop()
      pulseAnimation2.stop()
    }
  }, [])

  const float1Y = float1.interpolate({ inputRange: [0, 1], outputRange: [0, -50] })
  const float1X = float1.interpolate({ inputRange: [0, 1], outputRange: [0, 30] })
  const float2Y = float2.interpolate({ inputRange: [0, 1], outputRange: [0, -40] })
  const float2X = float2.interpolate({ inputRange: [0, 1], outputRange: [0, -25] })
  const float3Y = float3.interpolate({ inputRange: [0, 1], outputRange: [0, -60] })
  const float3X = float3.interpolate({ inputRange: [0, 1], outputRange: [0, 40] })
  const float4Y = float4.interpolate({ inputRange: [0, 1], outputRange: [0, -35] })
  const float4X = float4.interpolate({ inputRange: [0, 1], outputRange: [0, -30] })
  const float5Y = float5.interpolate({ inputRange: [0, 1], outputRange: [0, -45] })
  const float5X = float5.interpolate({ inputRange: [0, 1], outputRange: [0, 35] })

  const rotate1Deg = rotate1.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "360deg"] })
  const rotate2Deg = rotate2.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "-360deg"] })
  const rotate3Deg = rotate3.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "720deg"] })

  const styles = StyleSheet.create({
    container: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      pointerEvents: "none",
    },
    floatingElement: {
      position: "absolute",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.6,
      shadowRadius: 20,
      elevation: 15,
    },
  })

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.floatingElement,
          {
            top: height * 0.15,
            left: width * 0.08,
            width: 80,
            height: 80,
            borderRadius: 40,
            shadowColor: isDark ? "#6366f1" : "#8b5cf6",
            opacity: opacity1,
            transform: [
              { translateY: float1Y },
              { translateX: float1X },
              { rotate: rotate1Deg },
              { scale: scale1 },
              { scale: pulse1 },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={isDark ? ["#6366f1", "#8b5cf6", "#d946ef"] : ["#a78bfa", "#c084fc", "#e879f9"]}
          style={{ width: "100%", height: "100%", borderRadius: 40 }}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.floatingElement,
          {
            top: height * 0.35,
            right: width * 0.12,
            width: 60,
            height: 60,
            borderRadius: 30,
            shadowColor: isDark ? "#8b5cf6" : "#a78bfa",
            opacity: opacity2,
            transform: [{ translateY: float2Y }, { translateX: float2X }, { rotate: rotate2Deg }, { scale: scale2 }],
          },
        ]}
      >
        <LinearGradient
          colors={isDark ? ["#8b5cf6", "#d946ef", "#f59e0b"] : ["#c084fc", "#e879f9", "#fbbf24"]}
          style={{ width: "100%", height: "100%", borderRadius: 30 }}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.floatingElement,
          {
            bottom: height * 0.25,
            left: width * 0.15,
            width: 100,
            height: 100,
            borderRadius: 50,
            shadowColor: isDark ? "#06b6d4" : "#67e8f9",
            opacity: opacity3,
            transform: [{ translateY: float3Y }, { translateX: float3X }, { rotate: rotate3Deg }, { scale: pulse2 }],
          },
        ]}
      >
        <LinearGradient
          colors={isDark ? ["#06b6d4", "#3b82f6", "#6366f1"] : ["#67e8f9", "#60a5fa", "#a78bfa"]}
          style={{ width: "100%", height: "100%", borderRadius: 50 }}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.floatingElement,
          {
            top: height * 0.55,
            right: width * 0.25,
            width: 70,
            height: 70,
            borderRadius: 35,
            shadowColor: isDark ? "#f59e0b" : "#fbbf24",
            opacity: opacity1,
            transform: [{ translateY: float4Y }, { translateX: float4X }, { rotate: rotate1Deg }, { scale: scale1 }],
          },
        ]}
      >
        <LinearGradient
          colors={isDark ? ["#f59e0b", "#ef4444", "#ec4899"] : ["#fbbf24", "#f87171", "#f472b6"]}
          style={{ width: "100%", height: "100%", borderRadius: 35 }}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.floatingElement,
          {
            bottom: height * 0.45,
            right: width * 0.08,
            width: 50,
            height: 50,
            borderRadius: 25,
            shadowColor: isDark ? "#10b981" : "#34d399",
            opacity: opacity2,
            transform: [
              { translateY: float5Y },
              { translateX: float5X },
              { rotate: rotate2Deg },
              { scale: scale2 },
              { scale: pulse1 },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={isDark ? ["#10b981", "#06b6d4", "#6366f1"] : ["#34d399", "#67e8f9", "#a78bfa"]}
          style={{ width: "100%", height: "100%", borderRadius: 25 }}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.floatingElement,
          {
            top: height * 0.25,
            left: width * 0.75,
            width: 30,
            height: 30,
            borderRadius: 15,
            backgroundColor: isDark ? "#8b5cf6" : "#c084fc",
            shadowColor: isDark ? "#8b5cf6" : "#c084fc",
            opacity: opacity3,
            transform: [{ translateY: float1Y }, { rotate: rotate3Deg }, { scale: pulse2 }],
          },
        ]}
      />

      <Animated.View
        style={[
          styles.floatingElement,
          {
            bottom: height * 0.15,
            right: width * 0.45,
            width: 25,
            height: 25,
            borderRadius: 12.5,
            backgroundColor: isDark ? "#06b6d4" : "#67e8f9",
            shadowColor: isDark ? "#06b6d4" : "#67e8f9",
            opacity: opacity1,
            transform: [{ translateY: float2Y }, { rotate: rotate1Deg }, { scale: pulse1 }],
          },
        ]}
      />
    </View>
  )
}
