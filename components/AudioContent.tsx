import { Text, View, TouchableOpacity, Animated, FlatList, StyleSheet } from "react-native"
import { useState, useRef, useEffect } from "react"
import { Audio } from "expo-av" // Expo pour gérer l'audio (enregistrement / lecture)
import { LinearGradient } from "expo-linear-gradient" // Dégradé d'arrière-plan
import { useTheme } from "../contexts/ThemeContext" // Contexte de thème (sombre/clair)
import { ThemeToggle } from "./ThemeToggle" // Bouton pour basculer le thème
import { AnimatedListItem } from "./AnimatedListItem" // Item animé de la liste des enregistrements
import { FloatingElements } from "./FloatingElements" // Éléments flottants décoratifs
import LottieView from "lottie-react-native" // Animations Lottie (JSON animés)

// Structure représentant un enregistrement audio
interface Recording {
  id: string
  uri: string
  name: string
  date: string
}

export const AudioContent = () => {
  const { isDark } = useTheme() // Récupère si on est en thème sombre
  const [recording, setRecording] = useState<Audio.Recording | null>(null) // Enregistrement en cours
  const [isRecording, setIsRecording] = useState(false) // État "enregistrement en cours"
  const [recordings, setRecordings] = useState<Recording[]>([]) // Liste des enregistrements terminés
  const [currentSound, setCurrentSound] = useState<Audio.Sound | null>(null) // Son actuellement joué
  const animationRef = useRef<LottieView>(null) // Référence à l’animation Lottie

  // Animations
  const buttonScale = useRef(new Animated.Value(1)).current // Animation d’échelle du bouton
  const pulseAnim = useRef(new Animated.Value(1)).current // Effet pulsation
  const titleFade = useRef(new Animated.Value(0)).current // Apparition du titre
  const micRotate = useRef(new Animated.Value(0)).current // Rotation du micro quand ça enregistre

  // Lance l’animation Lottie au montage
  useEffect(() => {
    animationRef.current?.play()
  }, [])

  // Animation du titre + nettoyage si enregistrement ou son actif
  useEffect(() => {
    Animated.timing(titleFade, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start()

    return () => {
      if (recording) {
        recording.stopAndUnloadAsync() // Arrêter proprement un enregistrement
      }
      if (currentSound) {
        currentSound.unloadAsync() // Décharger un son en lecture
      }
    }
  }, [recording, currentSound])

  // Animation micro & pulsation quand on enregistre
  useEffect(() => {
    if (isRecording) {
      // Rotation infinie du micro
      Animated.loop(
        Animated.timing(micRotate, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ).start()

      // Effet pulsation du bouton
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
        ]),
      ).start()
    } else {
      // Réinitialiser les animations si on arrête
      micRotate.stopAnimation()
      micRotate.setValue(0)
      pulseAnim.setValue(1)
    }
  }, [isRecording])

  // Fonction pour démarrer l'enregistrement
  const startRecording = async () => {
    try {
      // Demande permission micro
      await Audio.requestPermissionsAsync()
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      })

      // Création d’un enregistrement avec paramètres spécifiques Android/iOS
      const { recording } = await Audio.Recording.createAsync({
        android: {
          extension: ".wav",
          outputFormat: Audio.AndroidOutputFormat.DEFAULT,
          audioEncoder: Audio.AndroidAudioEncoder.DEFAULT,
          sampleRate: 44100,
          numberOfChannels: 2,
          bitRate: 128000,
        },
        ios: {
          extension: ".wav",
          outputFormat: Audio.IOSOutputFormat.LINEARPCM,
          audioQuality: Audio.IOSAudioQuality.HIGH,
          sampleRate: 44100,
          numberOfChannels: 2,
          bitRate: 128000,
          linearPCMBitDepth: 16,
          linearPCMIsBigEndian: false,
          linearPCMIsFloat: false,
        },
        web: {}, // (pas encore géré mais obligatoire)
      })

      setRecording(recording)
      setIsRecording(true)

      // Animation du bouton qui se réduit légèrement
      Animated.spring(buttonScale, {
        toValue: 0.95,
        tension: 150,
        friction: 8,
        useNativeDriver: true,
      }).start()
    } catch (err) {
      console.error("Erreur démarrage enregistrement", err)
    }
  }

  // Fonction pour arrêter l'enregistrement
  const stopRecording = async () => {
    if (!recording) return

    setIsRecording(false)

    try {
      await recording.stopAndUnloadAsync() // Arrête l’enregistrement
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
      })

      const uri = recording.getURI()
      if (uri) {
        // Ajoute un nouvel enregistrement dans la liste
        const newRecording = {
          id: Date.now().toString(),
          uri: uri,
          name: `🎵 Rakitra ${recordings.length + 1}`,
          date: new Date().toLocaleString("fr-FR"),
        }
        setRecordings((prev) => [newRecording, ...prev]) // Insère en haut de la liste
      }
      setRecording(null)
    } catch (err) {
      console.error("Erreur arrêt enregistrement", err)
    }
  }

  // Fonction pour lire un enregistrement audio
  const playRecording: (uri: string) => Promise<void> = async (uri: string) => {
    try {
      if (currentSound) {
        await currentSound.unloadAsync() // Décharger le son précédent
      }

      // Crée un nouvel objet Audio.Sound et lance la lecture
      const { sound } = await Audio.Sound.createAsync({ uri }, { shouldPlay: true })

      setCurrentSound(sound)
      await sound.playAsync()
    } catch (err) {
      console.error("Erreur lecture audio", err)
    }
  }

  // Transformation pour animer la rotation du micro
  const micRotateInterpolate = micRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  })

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? "#111827" : "#f9fafb",
    },
    gradientContainer: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
    contentContainer: {
      flex: 1,
      paddingHorizontal: 24,
      paddingTop: 48,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 24,
      height: 56,
    },
    titleContainer: {
      flex: 1,
      justifyContent: "center",
    },
    title: {
      fontSize: 36,
      fontWeight: "bold",
      color: isDark ? "#ffffff" : "#111827",
      lineHeight: 44,
      includeFontPadding: false,
      textAlignVertical: "center",
      textShadowColor: isDark ? "#6366f1" : "#8b5cf6",
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 8,
    },
    themeToggleContainer: {
      marginLeft: 16,
      justifyContent: "center",
    },
    recordButtonContainer: {
      alignItems: "center",
      marginBottom: 32,
    },
    recordButton: {
      width: 96,
      height: 96,
      borderRadius: 48,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: isRecording ? "#ef4444" : "#6366f1",
      shadowColor: isRecording ? "#ef4444" : "#6366f1",
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.6,
      shadowRadius: 24,
      elevation: 20,
      borderWidth: 3,
      borderColor: isDark ? "#ffffff20" : "#ffffff40",
    },
    recordIcon: {
      fontSize: 36,
    },
    recordingsContainer: {
      flex: 1,
      backgroundColor: isDark ? "#ffffff08" : "#ffffff20",
      borderRadius: 24,
      padding: 16,
      borderWidth: 1,
      borderColor: isDark ? "#ffffff15" : "#ffffff30",
    },
    recordingsTitle: {
      fontSize: 24,
      fontWeight: "bold",
      marginBottom: 20,
      paddingHorizontal: 8,
      color: isDark ? "#ffffff" : "#111827",
      textShadowColor: isDark ? "#8b5cf6" : "#6366f1",
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 4,
    },
    emptyStateContainer: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: isDark ? "#ffffff05" : "#ffffff15",
      borderRadius: 20,
      margin: 8,
      padding: 32,
      borderWidth: 1,
      borderColor: isDark ? "#ffffff10" : "#ffffff25",
    },
    emptyStateText: {
      fontSize: 18,
      marginTop: 8,
      color: isDark ? "#d1d5db" : "#6b7280",
      textAlign: "center",
      fontWeight: "500",
    },
    lottieAnimation: {
      width: 100,
      height: 100,
    },
    flatListContent: {
      paddingBottom: 20,
    },
  })

  return (
    <View style={styles.container}>
      {/* Dégradé d'arrière-plan */}
      <LinearGradient
        colors={isDark ? ["#0f172a", "#1e293b", "#334155"] : ["#f1f5f9", "#e2e8f0", "#cbd5e1"]}
        style={styles.gradientContainer}
      />

      {/* Éléments flottants animés */}
      <FloatingElements />

      <View style={styles.contentContainer}>
        {/* Header avec titre et bouton de thème */}
        <View style={styles.header}>
          <Animated.View style={[styles.titleContainer, { opacity: titleFade }]}>
            <Text style={styles.title}>ToroHoAhy</Text>
          </Animated.View>

          <View style={styles.themeToggleContainer}>
            <ThemeToggle />
          </View>
        </View>

        {/* Bouton d'enregistrement */}
        <Animated.View
          style={[
            styles.recordButtonContainer,
            {
              transform: [{ scale: buttonScale }, { scale: pulseAnim }],
            },
          ]}
        >
          <TouchableOpacity onPress={isRecording ? stopRecording : startRecording} style={styles.recordButton}>
            {/* Icône micro/stop animé */}
            <Animated.View
              style={{
                transform: [{ rotate: micRotateInterpolate }],
              }}
            >
              <Text style={styles.recordIcon}>{isRecording ? "⏹" : "🎙️"}</Text>
            </Animated.View>
          </TouchableOpacity>
        </Animated.View>

        {/* Liste des enregistrements */}
        <View style={styles.recordingsContainer}>
          <Text style={styles.recordingsTitle}>Ny rakitra ✨</Text>

          {recordings.length > 0 ? (
            <FlatList
              data={recordings}
              keyExtractor={(item) => item.id}
              renderItem={({ item, index }) => <AnimatedListItem item={item} index={index} onPlay={playRecording} />}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.flatListContent}
              decelerationRate="fast"
              scrollEventThrottle={16}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              windowSize={10}
            />
          ) : (
            // Message quand aucun enregistrement
            <View style={styles.emptyStateContainer}>
              <LottieView
                ref={animationRef}
                source={isDark ? require("../assets/mic1.json") : require("../assets/mic2.json")}
                autoPlay
                loop
                style={styles.lottieAnimation}
                speed={1.2}
              />
              <Text style={styles.emptyStateText}>Tsy misy rakitra voarakitra</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  )
}
