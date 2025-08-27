"use client"

import type React from "react"
import { useRef } from "react"
import { TouchableOpacity, View, Animated } from "react-native"
import { useTheme } from "../contexts/ThemeContext"

export const ThemeToggle: React.FC = () => {
  const { isDark, toggleTheme } = useTheme()
  const scaleAnim = useRef(new Animated.Value(1)).current
  const rotateAnim = useRef(new Animated.Value(0)).current

  const handlePress = () => {
    Animated.parallel([
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.9,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start(() => {
      rotateAnim.setValue(0)
    })

    toggleTheme()
  }

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  })

  return (
    <Animated.View
      style={{
        transform: [{ scale: scaleAnim }, { rotate: rotateInterpolate }],
      }}
    >
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.7}
        style={{
          width: 50,
          height: 50,
          borderRadius: 25,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: isDark ? "#1f2937" : "#ffffff",
          borderWidth: 2,
          borderColor: isDark ? "#374151" : "#e5e7eb",
          shadowColor: isDark ? "#3b82f6" : "#6366f1",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 8,
        }}
      >
        <View
          style={{
            width: 24,
            height: 24,
            borderRadius: 12,
            backgroundColor: isDark ? "#fbbf24" : "#3b82f6",
            position: "relative",
          }}
        >
          {isDark && (
            <View
              style={{
                position: "absolute",
                right: -6,
                top: 2,
                width: 18,
                height: 18,
                borderRadius: 10,
                backgroundColor: "#1f2937",
              }}
            />
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  )
}
