"use client"

import type React from "react"
import { useEffect, useState, useRef } from "react"
import {
  Text,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
  Dimensions,
  Easing,
} from "react-native"
import { Audio } from "expo-av"
import { useTheme } from "../contexts/ThemeContext"
import { ThemeToggle } from "./ThemeToggle"

const SERVER_URL = "http://192.168.88.192:3001"
const { width, height } = Dimensions.get("window")

interface Document {
  id: number
  name: string
  color: string
  bgColor: string
  keywords: string[]
}

export const ScreenContent: React.FC = () => {
  const { isDark } = useTheme()
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [currentMessage, setCurrentMessage] = useState<string>("🎧 Assistant vocal en malagasy")
  const [currentAudioIndex, setCurrentAudioIndex] = useState<number>(0)
  const [totalAudioChunks, setTotalAudioChunks] = useState<number>(0)

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(50)).current
  const scaleAnim = useRef(new Animated.Value(0.8)).current
  const documentsAnim = useRef(new Animated.Value(0)).current
  const headerAnim = useRef(new Animated.Value(-100)).current

  // Documents et leurs couleurs correspondantes
  const documents: Document[] = [
    {
      id: 1,
      name: "Kara-panondro",
      color: "mena",
      bgColor: "#ff4444",
      keywords: ["cin"],
    },
    {
      id: 2,
      name: "Taratasy fanamarinam-ponenana",
      color: "manga",
      bgColor: "#4444ff",
      keywords: ["fonenana"],
    },
    {
      id: 3,
      name: "Kopia nahaterahana",
      color: "maitso",
      bgColor: "#44ff44",
      keywords: ["kopia"],
    },
    {
      id: 4,
      name: "Taratasim-panambadiana",
      color: "mavo",
      bgColor: "#ffff44",
      keywords: ["mariazy"],
    },
    {
      id: 5,
      name: "Taratasim-pahafatesana",
      color: "volom-boasary",
      bgColor: "#ff8844",
      keywords: ["décès"],
    },
  ]

  // Animation d'entrée de la page
  useEffect(() => {
    const startAnimations = () => {
      Animated.parallel([
        // Fade in général
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        // Slide up du contenu
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 800,
          easing: Easing.out(Easing.back(1.2)),
          useNativeDriver: true,
        }),
        // Scale du contenu principal
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 600,
          easing: Easing.out(Easing.back(1.1)),
          useNativeDriver: true,
        }),
        // Header slide down
        Animated.timing(headerAnim, {
          toValue: 0,
          duration: 700,
          delay: 200,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start()

      // Animation des documents avec délai
      setTimeout(() => {
        Animated.timing(documentsAnim, {
          toValue: 1,
          duration: 600,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }).start()
      }, 400)
    }

    startAnimations()
  }, [])

  // Fonction pour lire séquentiellement tous les chunks audio
  const playAllAudioChunks = async (audioUrls: string[]): Promise<void> => {
    if (!audioUrls || audioUrls.length === 0) return

    setTotalAudioChunks(audioUrls.length)

    for (let i = 0; i < audioUrls.length; i++) {
      setCurrentAudioIndex(i + 1)

      try {
        console.log(`Playing chunk ${i + 1}/${audioUrls.length}`)

        const { sound } = await Audio.Sound.createAsync({
          uri: audioUrls[i],
        })

        await sound.playAsync()

        await new Promise<void>((resolve) => {
          const onPlaybackStatusUpdate = (status: any) => {
            if (status.isLoaded && status.didJustFinish) {
              sound.setOnPlaybackStatusUpdate(null)
              resolve()
            }
          }
          sound.setOnPlaybackStatusUpdate(onPlaybackStatusUpdate)
        })

        await sound.unloadAsync()
      } catch (error) {
        console.error(`Error playing chunk ${i + 1}:`, error)
      }
    }

    setCurrentAudioIndex(0)
    setTotalAudioChunks(0)
  }

  // Fonction pour interagir avec le backend
  const askBackend = async (keywords: string[]): Promise<void> => {
    try {
      setIsLoading(true)
      setCurrentMessage("🔄 Recherche des informations...")
      setCurrentAudioIndex(0)
      setTotalAudioChunks(0)

      console.log("📡 Envoi au backend:", keywords[0])

      const response = await fetch(`${SERVER_URL}/transcription`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: keywords[0] }),
      })

      console.log("✅ Réponse reçu, status:", response.status)

      if (!response.ok) {
        const errorText = await response.text()
        console.error("❌ Erreur HTTP:", response.status, errorText)
        throw new Error(`Erreur ${response.status}`)
      }

      const responseData = await response.json()
      console.log("📦 Données reçues:", responseData)

      if (!responseData.success) {
        throw new Error("Erreur dans la réponse du serveur")
      }

      setCurrentMessage(responseData.text || "Réponse reçue")

      if (responseData.audioUrls && responseData.audioUrls.length > 0) {
        console.log(`🎵 Received ${responseData.audioUrls.length} audio chunks`)

        if (responseData.audioUrls.length === 1) {
          // Un seul chunk, lecture simple
          const { sound } = await Audio.Sound.createAsync({
            uri: responseData.audioUrls[0],
          })
          await sound.playAsync()
        } else {
          // Multiple chunks, lecture séquentielle
          await playAllAudioChunks(responseData.audioUrls)
        }
      } else {
        console.error("❌ Aucun audio reçu")
        setCurrentMessage("✅ Réponse reçue (sans audio)")
      }
    } catch (error) {
      console.error("💥 Erreur complète:", error)
      setCurrentMessage("❌ Erreur de connexion")
    } finally {
      setIsLoading(false)
    }
  }

  // Animation pour les boutons de documents
  const animateDocumentPress = (callback: () => void) => {
    const buttonScale = new Animated.Value(1)

    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1.05,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start()

    callback()
  }

  // Au démarrage, lire le message d'accueil
  useEffect(() => {
    askBackend(["tongasoa"])
  }, [])

  const styles = createStyles(isDark)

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
      <ThemeToggle />

      {/* Header animé */}
      <Animated.View style={[styles.headerContainer, { transform: [{ translateY: headerAnim }] }]}>
        <Text style={styles.headerTitle}>TorohoAhy</Text>
      </Animated.View>

      {/* Indicateur de progression audio */}
      {totalAudioChunks > 0 && (
        <Animated.View style={styles.progressContainer}>
          <Text style={styles.progressText}>
            🔊 Écoute {currentAudioIndex > 0 ? `${currentAudioIndex}/${totalAudioChunks}` : "..."}
          </Text>
        </Animated.View>
      )}

      {isLoading ? (
        <Animated.View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4CAF50" />
          <Text style={styles.loadingText}>Chargement...</Text>
        </Animated.View>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Message actuel */}
          <Animated.View style={styles.messageContainer}>
            <Text style={styles.messageText}>{currentMessage}</Text>
          </Animated.View>

          {/* Instructions */}
          <Animated.View style={styles.instructionsContainer}>
            <Text style={styles.instructionsText}>👇Tsindrio ny iray amin'ireto</Text>
          </Animated.View>

          {/* Boutons de documents animés */}
          <Animated.View style={[styles.documentsContainer, { opacity: documentsAnim }]}>
            {documents.map((doc, index) => (
              <Animated.View
                key={doc.id}
                style={[
                  styles.documentButtonContainer,
                  {
                    transform: [
                      {
                        translateY: documentsAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [50 * (index + 1), 0],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <TouchableOpacity
                  style={[styles.documentButton, { backgroundColor: doc.bgColor }]}
                  onPress={() => animateDocumentPress(() => askBackend(doc.keywords))}
                  activeOpacity={0.8}
                >
                  <Text style={styles.documentColorText}>{doc.color}</Text>
                  <Text style={styles.documentNameText}>{doc.name}</Text>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </Animated.View>

          
        </ScrollView>
      )}
    </Animated.View>
  )
}

const createStyles = (isDark: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? "#000" : "#fff",
      padding: 20,
    },
    headerContainer: {
      alignItems: "center",
      marginTop: 40,
      marginBottom: 20,
    },
    headerTitle: {
      fontSize: 24,
      color: isDark ? "#fff" : "#000",
      textAlign: "left",
      fontWeight: "bold",
      letterSpacing: 1,
    },
    progressContainer: {
      alignItems: "center",
      marginBottom: 10,
    },
    progressText: {
      color: isDark ? "#4CAF50" : "#2E7D32",
      textAlign: "center",
      fontSize: 14,
      fontWeight: "600",
    },
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    loadingText: {
      color: isDark ? "#fff" : "#000",
      marginTop: 15,
      fontSize: 16,
      fontWeight: "500",
    },
    scrollContent: {
      alignItems: "center",
      paddingBottom: 30,
    },
    messageContainer: {
      marginBottom: 25,
      paddingHorizontal: 15,
    },
    messageText: {
      fontSize: 16,
      color: isDark ? "#fff" : "#000",
      textAlign: "center",
      lineHeight: 24,
      fontWeight: "500",
    },
    instructionsContainer: {
      marginBottom: 25,
    },
    instructionsText: {
      color: isDark ? "#ccc" : "#666",
      textAlign: "center",
      fontSize: 16,
      fontWeight: "600",
    },
    documentsContainer: {
      width: "100%",
      alignItems: "center",
    },
    documentButtonContainer: {
      width: "100%",
      alignItems: "center",
      marginBottom: 12,
    },
    documentButton: {
      padding: 18,
      borderRadius: 16,
      width: "95%",
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 6,
      elevation: 8,
      transform: [{ scale: 1 }],
    },
    documentColorText: {
      color: "#000",
      fontWeight: "bold",
      fontSize: 18,
      marginBottom: 6,
      letterSpacing: 0.5,
    },
    documentNameText: {
      color: "#000",
      fontSize: 14,
      textAlign: "center",
      fontWeight: "600",
      lineHeight: 18,
    },
    footerContainer: {
      marginTop: 30,
      paddingHorizontal: 20,
    },
    footerText: {
      color: isDark ? "#999" : "#666",
      textAlign: "center",
      fontSize: 12,
      fontStyle: "italic",
    },
  })
