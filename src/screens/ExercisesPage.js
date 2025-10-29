import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Modal,
} from "react-native";
import Layout from "../components/Layout";
import { CustomButton } from "../components";
import { Video } from "expo-av";

const ExercisesPage = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [customPlan, setCustomPlan] = useState([]);

  const exerciseData = {
    Göğüs: [
      {
        name: "Bench Press",
        video: require("../../assets/videos/benchpress.mp4"),
      },
      {
        name: "Incline Dumbbell Press",
        video: require("../../assets/videos/inclinepress.mp4"),
      },
    ],
    Sırt: [
      { name: "Lat Pulldown", video: require("../../assets/videos/latpulldown.mp4") },
      { name: "Barbell Row", video: require("../../assets/videos/barbellrow.mp4") },
    ],
    Omuz: [
      { name: "Overhead Press", video: require("../../assets/videos/overheadpress.mp4") },
      { name: "Lateral Raise", video: require("../../assets/videos/lateralraise.mp4") },
    ],
    Kol: [
      { name: "Barbell Curl", video: require("../../assets/videos/barbellcurl.mp4") },
      { name: "Triceps Pushdown", video: require("../../assets/videos/tricepspushdown.mp4") },
    ],
    Bacak: [
      { name: "Squat", video: require("../../assets/videos/squat.mp4") },
      { name: "Leg Press", video: require("../../assets/videos/legpress.mp4") },
    ],
    Karın: [
      { name: "Crunch", video: require("../../assets/videos/crunch.mp4") },
      { name: "Plank", video: require("../../assets/videos/plank.mp4") },
    ],
  };

  const openVideo = (video) => {
    setCurrentVideo(video);
    setShowVideo(true);
  };

  const addToCustomPlan = (exercise) => {
    if (!customPlan.find((ex) => ex.name === exercise.name)) {
      setCustomPlan([...customPlan, exercise]);
    }
  };

  return (
    <Layout>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.pageTitle}>🏋️‍♂️ Egzersiz Rehberi</Text>

        {/* Her bölge doğrudan ekranda listeleniyor */}
        {Object.keys(exerciseData).map((region) => (
          <View key={region} style={styles.regionBox}>
            <Text style={styles.regionTitle}>{region}</Text>
            {exerciseData[region].map((exercise) => (
              <View key={exercise.name} style={styles.exerciseRow}>
                <Text style={styles.exerciseName}>{exercise.name}</Text>
                <View style={styles.buttons}>
                  <CustomButton
                    buttonText="İzle"
                    setWidth="45%"
                    handleOnPress={() => openVideo(exercise.video)}
                    buttonColor="#FFA040"
                    pressedButtonColor="#f89028ff"
                  />
                  <CustomButton
                    buttonText="Ekle"
                    setWidth="45%"
                    handleOnPress={() => addToCustomPlan(exercise)}
                    buttonColor="#333"
                    pressedButtonColor="#555"
                  />
                </View>
              </View>
            ))}
          </View>
        ))}

        {/* Benim Programım */}
        {customPlan.length > 0 && (
          <View style={styles.customPlanBox}>
            <Text style={styles.regionTitle}>💪 Benim Programım</Text>
            {customPlan.map((ex) => (
              <Text key={ex.name} style={styles.customItem}>
                • {ex.name}
              </Text>
            ))}
          </View>
        )}

        {/* Video Modal */}
        <Modal visible={showVideo} transparent animationType="fade">
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Video
                source={currentVideo}
                rate={1.0}
                volume={1.0}
                resizeMode="contain"
                shouldPlay
                useNativeControls
                style={styles.video}
              />
              <CustomButton
                buttonText="Kapat"
                setWidth="60%"
                handleOnPress={() => setShowVideo(false)}
                buttonColor="#FFA040"
                pressedButtonColor="#f89028ff"
              />
            </View>
          </View>
        </Modal>
      </ScrollView>
    </Layout>
  );
};

export default ExercisesPage;

const styles = StyleSheet.create({
  scrollContainer: {
    paddingBottom: 50,
    alignItems: "center",
  },
  pageTitle: {
    color: "#FFA040",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 15,
  },
  regionBox: {
    width: "90%",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 15,
    marginBottom: 25,
    padding: 15,
  },
  regionTitle: {
    color: "#FFA040",
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 10,
  },
  exerciseRow: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 10,
    padding: 10,
    marginVertical: 6,
  },
  exerciseName: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  customPlanBox: {
    width: "90%",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 15,
    padding: 15,
    marginTop: 20,
  },
  customItem: {
    color: "white",
    fontSize: 15,
    marginVertical: 3,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "rgba(26,26,26,0.9)",
    borderRadius: 15,
    width: "85%",
    padding: 20,
    alignItems: "center",
  },
  video: {
    width: 300,
    height: 200,
    marginBottom: 15,
  },
});
