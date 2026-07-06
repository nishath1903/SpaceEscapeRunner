import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  // ===== GAME STATES =====
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [playerX, setPlayerX] = useState(0);

  // ===== STARS =====
  const [stars, setStars] = useState([
    { id: 1, top: 40, left: 30 },
    { id: 2, top: 120, left: 250 },
    { id: 3, top: 220, left: 90 },
    { id: 4, top: 320, left: 300 },
    { id: 5, top: 430, left: 170 },
    { id: 6, top: 520, left: 60 },
    { id: 7, top: 620, left: 260 },
    { id: 8, top: 720, left: 150 },
  ]);

  // ===== METEORS =====
  const [meteors, setMeteors] = useState([
    { id: 1, top: -50, left: 50 },
    { id: 2, top: -180, left: 180 },
    { id: 3, top: -320, left: 280 },
  ]);

  // ===== STAR ANIMATION =====
  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const timer = setInterval(() => {
      setStars((previous) =>
        previous.map((star) => ({
          ...star,
          top: star.top > 700 ? 0 : star.top + 5,
        })),
      );
    }, 50);

    return () => clearInterval(timer);
  }, [gameStarted, gameOver]);

  // ===== METEOR ANIMATION =====
  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const timer = setInterval(() => {
      setMeteors((previous) =>
        previous.map((meteor) => ({
          ...meteor,
          top: meteor.top > 700 ? -50 : meteor.top + 8,
        })),
      );
    }, 50);

    return () => clearInterval(timer);
  }, [gameStarted, gameOver]);

  // ===== COLLISION DETECTION =====
  // ===== COLLISION DETECTION =====
  useEffect(() => {
    if (!gameStarted || gameOver) return;

    meteors.forEach((meteor) => {
      // Spaceship position
      const shipLeft = 170 + playerX;
      const shipRight = shipLeft + 40;
      const shipTop = 620;
      const shipBottom = 700;

      // Meteor position
      const meteorLeft = meteor.left;
      const meteorRight = meteor.left + 30;
      const meteorTop = meteor.top;
      const meteorBottom = meteor.top + 30;

      const collision =
        shipLeft < meteorRight &&
        shipRight > meteorLeft &&
        shipTop < meteorBottom &&
        shipBottom > meteorTop;

      if (collision) {
        setGameOver(true);
        setGameStarted(false);
      }
    });
  }, [meteors, playerX, gameStarted, gameOver]);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚀 Space Escape Runner</Text>

      <Text style={styles.score}>Current Score: {score}</Text>

      {!gameStarted && !gameOver ? (
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            setScore(0);
            setPlayerX(0);
            setGameOver(false);
            setGameStarted(true);
          }}
        >
          <Text style={styles.buttonText}>Start Game</Text>
        </TouchableOpacity>
      ) : gameStarted ? (
        <View style={styles.gameArea}>
          {/* ⭐ Stars */}
          {stars.map((star) => (
            <View
              key={star.id}
              style={[
                styles.star,
                {
                  top: star.top,
                  left: star.left,
                },
              ]}
            />
          ))}

          {/* ☄️ Meteors */}
          {meteors.map((meteor) => (
            <View
              key={meteor.id}
              style={[
                styles.meteor,
                {
                  top: meteor.top,
                  left: meteor.left,
                },
              ]}
            />
          ))}

          {/* 🚀 Spaceship */}
          <View
            style={[
              styles.spaceship,
              {
                transform: [{ translateX: playerX }],
              },
            ]}
          >
            <View style={styles.shipNose} />
            <View style={styles.shipBody} />
            <View style={styles.shipWingLeft} />
            <View style={styles.shipWingRight} />
          </View>

          {/* 🎮 Controls */}
          <View style={styles.controls}>
            <TouchableOpacity
              style={styles.controlButton}
              onPress={() => {
                if (playerX > -120) {
                  setPlayerX(playerX - 20);
                }
              }}
            >
              <Text style={styles.controlButtonText}>⬅ Move Left</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.controlButton}
              onPress={() => {
                if (playerX < 120) {
                  setPlayerX(playerX + 20);
                }
              }}
            >
              <Text style={styles.controlButtonText}>Move Right ➡</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.gameOverContainer}>
          <Text style={styles.gameOverText}>💥 GAME OVER</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              setPlayerX(0);
              setScore(0);
              setGameOver(false);
              setGameStarted(true);
              setMeteors([
                { id: 1, top: -50, left: 50 },
                { id: 2, top: -180, left: 180 },
                { id: 3, top: -320, left: 280 },
              ]);
            }}
          >
            <Text style={styles.buttonText}>Play Again</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1026",
    alignItems: "center",
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 20,
  },

  score: {
    fontSize: 22,
    color: "#D1D5DB",
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#4F46E5",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 12,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },

  gameArea: {
    flex: 1,
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 30,
  },

  gameOverContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  gameOverText: {
    color: "#EF4444",
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: 30,
  },

  spaceship: {
    position: "absolute",
    bottom: 110,
    alignItems: "center",
  },

  shipNose: {
    width: 0,
    height: 0,
    borderLeftWidth: 16,
    borderRightWidth: 16,
    borderBottomWidth: 26,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "#60A5FA",
  },

  shipBody: {
    width: 40,
    height: 55,
    backgroundColor: "#2563EB",
    borderRadius: 8,
  },

  shipWingLeft: {
    position: "absolute",
    width: 15,
    height: 25,
    backgroundColor: "#93C5FD",
    left: -13,
    top: 32,
  },

  shipWingRight: {
    position: "absolute",
    width: 15,
    height: 25,
    backgroundColor: "#93C5FD",
    right: -13,
    top: 32,
  },

  controls: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  controlButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },

  controlButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  star: {
    position: "absolute",
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#FFFFFF",
  },

  meteor: {
    position: "absolute",
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#8B5E3C",
    borderWidth: 2,
    borderColor: "#D6A76C",
  },
});
