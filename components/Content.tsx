"use client"

import type React from "react"
import { useEffect, useRef } from "react"
import { Text, TouchableOpacity, StyleSheet, Animated, Dimensions, Easing, View } from "react-native"
import LottieView from "lottie-react-native"
import { useTheme } from "../contexts/ThemeContext"
import { ThemeToggle } from "./ThemeToggle"

const { width, height } = Dimensions.get("window")

interface ContentProps {
  onNavigateToAudio: () => void
  onNavigateToScreen: () => void
}

export const Content: React.FC<ContentProps> = ({ onNavigateToAudio, onNavigateToScreen }) => {
  const { isDark } = useTheme()

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(100)).current
  const scaleAnim = useRef(new Animated.Value(0.5)).current
  const headerAnim = useRef(new Animated.Value(-200)).current
  const buttonsAnim = useRef(new Animated.Value(0)).current
  const neonAnim = useRef(new Animated.Value(0)).current
  const pulseAnim = useRef(new Animated.Value(1)).current
  const rotateAnim = useRef(new Animated.Value(0)).current
  const glowAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    const startAnimations = () => {
      // Main entrance sequence
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1200,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 1000,
          easing: Easing.out(Easing.back(1.5)),
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 1100,
          easing: Easing.out(Easing.back(1.3)),
          useNativeDriver: true,
        }),
        Animated.timing(headerAnim, {
          toValue: 0,
          duration: 900,
          delay: 300,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start()

      // Buttons animation with stagger
      setTimeout(() => {
        Animated.timing(buttonsAnim, {
          toValue: 1,
          duration: 800,
          easing: Easing.out(Easing.back(1.2)),
          useNativeDriver: true,
        }).start()
      }, 600)

      // Continuous neon glow animation
      const startNeonGlow = () => {
        Animated.sequence([
          Animated.timing(neonAnim, {
            toValue: 1,
            duration: 2000,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: false,
          }),
          Animated.timing(neonAnim, {
            toValue: 0,
            duration: 2000,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: false,
          }),
        ]).start(() => startNeonGlow())
      }
      setTimeout(startNeonGlow, 800)

      // Pulse animation for buttons
      const startPulse = () => {
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.08,
            duration: 2500,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 2500,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]).start(() => startPulse())
      }
      setTimeout(startPulse, 1000)

      // Rotation animation for decorative elements
      const startRotation = () => {
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 20000,
          easing: Easing.linear,
          useNativeDriver: true,
        }).start(() => {
          rotateAnim.setValue(0)
          startRotation()
        })
      }
      setTimeout(startRotation, 1200)

      // Glow intensity animation
      const startGlow = () => {
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 3000,
            easing: Easing.inOut(Easing.cubic),
            useNativeDriver: false,
          }),
          Animated.timing(glowAnim, {
            toValue: 0.3,
            duration: 3000,
            easing: Easing.inOut(Easing.cubic),
            useNativeDriver: false,
          }),
        ]).start(() => startGlow())
      }
      setTimeout(startGlow, 1500)
    }

    startAnimations()
  }, [])

  const handleButtonPress = (callback: () => void) => {
    const buttonScale = new Animated.Value(1)

    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1.1,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start()

    setTimeout(callback, 200)
  }

  const styles = createStyles(isDark, neonAnim, glowAnim, rotateAnim)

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
      <Animated.View style={styles.neonBackground1} />
      <Animated.View style={styles.neonBackground2} />
      <Animated.View style={styles.neonBackground3} />

      <Animated.View style={[styles.headerContainer, { transform: [{ translateY: headerAnim }] }]}>
        <Text style={styles.headerTitle}>✨ TorohoAhy</Text>
        <ThemeToggle />
      </Animated.View>

      <Animated.View style={styles.contentContainer}>
        <Animated.View
          style={[
            styles.titleContainer,
            {
              opacity: buttonsAnim,
              transform: [{ scale: pulseAnim }],
            },
          ]}
        >
          <Text style={styles.mainTitle}>🌟 Vonona hanampy anao</Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.buttonsContainer,
            {
              opacity: buttonsAnim,
              transform: [
                {
                  translateY: buttonsAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <TouchableOpacity
            style={[styles.actionButton, styles.microphoneButton]}
            onPress={() => handleButtonPress(onNavigateToAudio)}
            activeOpacity={0.8}
          >
            <Animated.View style={[styles.buttonContent, { transform: [{ scale: pulseAnim }] }]}>
              <View style={styles.lottieContainer}>
                <LottieView
                  source={require("../assets/microphone.json")}
                  autoPlay
                  loop
                  style={styles.lottieIcon}
                  colorFilters={[
                    {
                      keypath: "*",
                      color: isDark ? "#7c3aed" : "#6366f1",
                    },
                  ]}
                />
              </View>
              <Text style={styles.buttonTitle}>Hiresaka</Text>
            </Animated.View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.touchButton]}
            onPress={() => handleButtonPress(onNavigateToScreen)}
            activeOpacity={0.8}
          >
            <Animated.View style={[styles.buttonContent, { transform: [{ scale: pulseAnim }] }]}>
              <View style={styles.lottieContainer}>
                <LottieView
                  source={require("../assets/touch.json")}
                  autoPlay
                  loop
                  style={styles.lottieIcon}
                  colorFilters={[
                    {
                      keypath: "*",
                      color: isDark ? "#3b82f6" : "#ec4899",
                    },
                  ]}
                />
              </View>
              <Text style={styles.buttonTitle}>Hanondro</Text>
            </Animated.View>
          </TouchableOpacity>
        </Animated.View>

        <Animated.View
          style={[
            styles.decorativeElement,
            {
              transform: [
                {
                  rotate: rotateAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ["0deg", "360deg"],
                  }),
                },
              ],
            },
          ]}
        />
      </Animated.View>
    </Animated.View>
  )
}

const createStyles = (
  isDark: boolean,
  neonAnim: Animated.Value,
  glowAnim: Animated.Value,
  rotateAnim: Animated.Value,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? "#0a0a1a" : "#f8f9ff",
      position: "relative",
    },
    neonBackground1: {
      position: "absolute",
      top: height * 0.1,
      left: -width * 0.3,
      width: width * 0.8,
      height: width * 0.8,
      borderRadius: width * 0.4,
      backgroundColor: isDark ? "#4c1d95" : "#e0e7ff",
      opacity: 0.3,
      transform: [
        {
          scale: neonAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0.8, 1.2],
          }),
        },
      ],
    },
    neonBackground2: {
      position: "absolute",
      top: height * 0.4,
      right: -width * 0.2,
      width: width * 0.6,
      height: width * 0.6,
      borderRadius: width * 0.3,
      backgroundColor: isDark ? "#7c3aed" : "#fce7f3",
      opacity: 0.25,
      transform: [
        {
          scale: neonAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [1.1, 0.9],
          }),
        },
      ],
    },
    neonBackground3: {
      position: "absolute",
      bottom: height * 0.1,
      left: width * 0.1,
      width: width * 0.5,
      height: width * 0.5,
      borderRadius: width * 0.25,
      backgroundColor: isDark ? "#3b82f6" : "#ddd6fe",
      opacity: 0.2,
      transform: [
        {
          scale: glowAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0.7, 1.3],
          }),
        },
      ],
    },
    headerContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 50,
      marginHorizontal: 20,
      marginBottom: 30,
    },
    headerTitle: {
      fontSize: 28,
      color: isDark ? "#ffffff" : "#1e1b4b",
      fontWeight: "bold",
      letterSpacing: 1.5,
      textShadowColor: isDark ? "#7c3aed" : "#c7d2fe",
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 8,
    },
    contentContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 20,
    },
    titleContainer: {
      alignItems: "center",
      marginBottom: 50,
    },
    mainTitle: {
      fontSize: 32,
      color: isDark ? "#ffffff" : "#1e1b4b",
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: 10,
      letterSpacing: 1,
      textShadowColor: isDark ? "#4c1d95" : "#a5b4fc",
      textShadowOffset: { width: 0, height: 3 },
      textShadowRadius: 10,
    },
    subtitle: {
      fontSize: 16,
      color: isDark ? "#c7d2fe" : "#6366f1",
      textAlign: "center",
      fontWeight: "500",
      letterSpacing: 0.5,
    },
    buttonsContainer: {
      width: "100%",
      alignItems: "center",
      gap: 25,
    },
    actionButton: {
      width: "90%",
      padding: 25,
      borderRadius: 20,
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.3,
      shadowRadius: 15,
      elevation: 12,
    },
    microphoneButton: {
      backgroundColor: isDark ? "#4c1d95" : "#e0e7ff",
      borderWidth: 2,
      borderColor: isDark ? "#7c3aed" : "#6366f1",
    },
    touchButton: {
      backgroundColor: isDark ? "#1e3a8a" : "#fce7f3",
      borderWidth: 2,
      borderColor: isDark ? "#3b82f6" : "#ec4899",
    },
    buttonContent: {
      alignItems: "center",
    },
    lottieContainer: {
      width: 60,
      height: 60,
      marginBottom: 10,
      justifyContent: "center",
      alignItems: "center",
    },
    lottieIcon: {
      width: 50,
      height: 50,
    },
    buttonTitle: {
      fontSize: 20,
      color: isDark ? "#ffffff" : "#1e1b4b",
      fontWeight: "bold",
      marginBottom: 5,
      letterSpacing: 0.5,
    },
    buttonSubtitle: {
      fontSize: 14,
      color: isDark ? "#c7d2fe" : "#6366f1",
      textAlign: "center",
      fontWeight: "500",
    },
    decorativeElement: {
      position: "absolute",
      bottom: 100,
      right: 30,
      width: 60,
      height: 60,
      borderRadius: 30,
      borderWidth: 3,
      borderColor: isDark ? "#7c3aed" : "#a5b4fc",
      opacity: 0.4,
    },
  })
