import type React from "react"
import { useRef, useEffect } from "react"
import { Text, View, TouchableOpacity, Animated, StyleSheet } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import { useTheme } from "../contexts/ThemeContext"

interface Recording {
  id: string
  uri: string
  name: string
  date: string
}

interface AnimatedListItemProps {
  item: Recording
  index: number
  onPlay: (uri: string) => Promise<void>
}

export const AnimatedListItem: React.FC<AnimatedListItemProps> = ({ item, index, onPlay }) => {
  const { isDark } = useTheme()
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(50)).current
  const scaleAnim = useRef(new Animated.Value(0.8)).current
  const glowAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    // Animation d'entrée avec délai basé sur l'index
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        delay: index * 100,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        delay: index * 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 400,
        delay: index * 100,
        useNativeDriver: true,
      }),
    ]).start()

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ]),
    ).start()
  }, [index])

  const handlePress = () => {
    // Animation de pression
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1.05,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start()

    onPlay(item.uri)
  }

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  })

  const styles = StyleSheet.create({
    container: {
      marginBottom: 16,
      paddingHorizontal: 16,
    },
    itemContainer: {
      borderRadius: 20,
      overflow: "hidden",
      shadowColor: isDark ? "#6366f1" : "#8b5cf6",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.4,
      shadowRadius: 16,
      elevation: 12,
      borderWidth: 1,
      borderColor: isDark ? "#ffffff20" : "#ffffff40",
    },
    gradientBackground: {
      padding: 20,
    },
    contentRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    textContainer: {
      flex: 1,
    },
    itemName: {
      fontSize: 18,
      fontWeight: "bold",
      color: isDark ? "#ffffff" : "#111827",
      textShadowColor: isDark ? "#8b5cf6" : "#6366f1",
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 3,
    },
    itemDate: {
      fontSize: 14,
      marginTop: 4,
      color: isDark ? "#d1d5db" : "#6b7280",
      fontWeight: "500",
    },
    playButtonContainer: {
      marginLeft: 16,
      width: 48,
      height: 48,
      borderRadius: 24,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: isDark ? "#6366f1" : "#8b5cf6",
      shadowColor: isDark ? "#6366f1" : "#8b5cf6",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.6,
      shadowRadius: 8,
      elevation: 8,
    },
    playIcon: {
      fontSize: 20,
    },
    glowOverlay: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      borderRadius: 20,
      backgroundColor: isDark ? "#6366f1" : "#8b5cf6",
    },
  })

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
        },
      ]}
    >
      <TouchableOpacity onPress={handlePress} style={styles.itemContainer}>
        <Animated.View style={[styles.glowOverlay, { opacity: glowOpacity }]} />

        <LinearGradient
          colors={isDark ? ["#1e293b", "#334155", "#475569"] : ["#ffffff", "#f8fafc", "#f1f5f9"]}
          style={styles.gradientBackground}
        >
          <View style={styles.contentRow}>
            <View style={styles.textContainer}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemDate}>{item.date}</Text>
            </View>

            <View style={styles.playButtonContainer}>
              <Text style={styles.playIcon}>▶️</Text>
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  )
}
