import { View, Text, Pressable, Animated } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef } from 'react';
import { db, auth } from '../firebaseConfig/firebaseConfig';
import { addDoc, collection } from 'firebase/firestore';
export default function ResultScreen() {
  const router = useRouter();
  const { score } = useLocalSearchParams();

  const scaleAnim = useRef(new Animated.Value(0)).current;

 useEffect(() => {
  Animated.spring(scaleAnim, {
    toValue: 1,
    useNativeDriver: true,
  }).start();

  if (score) {
    saveScore();
  }
}, [score]);
  const saveScore = async () => {
  try {
    const user = auth.currentUser;

    if (!user) return;

    await addDoc(collection(db, "results"), {
      email: user.email,
      score: Number(score),
      date: new Date().toISOString(),
    });

    console.log("Score saved 🔥");
  } catch (error) {
    console.log("Error saving score:", error);
  }
};
  const numericScore = Number(score);

  const message =
    numericScore > 15 ? '🔥 Excellent!' :
    numericScore > 10 ? '👍 Good Job!' :
    '💡 Keep Practicing!';

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#020617',
        padding: 20,
      }}
    >
      {/* Title */}
      <Text
        style={{
          fontSize: 30,
          fontWeight: 'bold',
          color: '#f1f5f9',
          marginBottom: 10,
        }}
      >
        🎉 Quiz Completed
      </Text>

      {/* Message */}
      <Text
        style={{
          fontSize: 18,
          color: '#94a3b8',
          marginBottom: 25,
        }}
      >
        {message}
      </Text>

      {/* Animated Score Card */}
      <Animated.View
        style={{
          transform: [{ scale: scaleAnim }],
          backgroundColor: '#0f172a',
          padding: 35,
          borderRadius: 25,
          alignItems: 'center',
          marginBottom: 30,
          width: '85%',
          borderWidth: 1,
          borderColor: '#1e293b',
          shadowColor: '#38bdf8',
          shadowOpacity: 0.4,
          shadowRadius: 15,
          elevation: 15,
        }}
      >
        <Text style={{ fontSize: 18, color: '#64748b' }}>
          Your Score
        </Text>

        <Text
          style={{
            fontSize: 50,
            fontWeight: 'bold',
            color: '#38bdf8',
            marginTop: 10,
          }}
        >
          {numericScore}
        </Text>
      </Animated.View>

      {/* Buttons Container */}
      <View style={{ flexDirection: 'row', gap: 15 }}>
        
        {/* Play Again */}
        <Pressable
          onPress={() => router.push('/')}
          style={({ pressed }) => ({
            backgroundColor: pressed ? '#0ea5e9' : '#38bdf8',
            paddingVertical: 12,
            paddingHorizontal: 25,
            borderRadius: 30,
          })}
        >
          <Text style={{ color: '#000', fontWeight: 'bold' }}>
            🔄 Play Again
          </Text>
        </Pressable>

        {/* Exit / Home */}
        <Pressable
          onPress={() => router.replace('/')}
          style={({ pressed }) => ({
            backgroundColor: pressed ? '#334155' : '#1e293b',
            paddingVertical: 12,
            paddingHorizontal: 25,
            borderRadius: 30,
          })}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>
            🏠 Home
          </Text>
        </Pressable>
      </View>

      {/* Footer */}
      <Text
        style={{
          marginTop: 40,
          color: '#475569',
          fontSize: 12,
        }}
      >
        Keep learning 🚀
      </Text>
    </View>
  );
}