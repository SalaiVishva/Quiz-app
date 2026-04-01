import { View, Text, Pressable, Animated } from 'react-native';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { questions } from '../../data/question';

export default function QuizScreen() {
  const router = useRouter(); 
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const current = questions[index];

  const handleAnswer = (option: string) => {
    let newScore = score;
    if (option === current.answer) newScore = score + 1;
    setScore(newScore);

    if (index + 1 < questions.length) setIndex(index + 1);
    else router.push('/Result?score=' + newScore);
  };

  // progress bar animation
  const progress = ((index + 1) / questions.length) * 100;
  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();
  }, [index]);

  return (
    <View style={{ flex: 1, backgroundColor: '#020617', padding: 20 }}>
      {/* Progress Text */}
      <Text style={{ color: '#94a3b8', marginBottom: 10, fontSize: 16 }}>
        Question {index + 1} / {questions.length}
      </Text>

      {/* Animated Progress Bar */}
      <View
        style={{
          height: 10,
          backgroundColor: '#1e293b',
          borderRadius: 10,
          marginBottom: 25,
        }}
      >
        <Animated.View
          style={{
            width: `${progress}%`,
            height: 10,
            backgroundColor: '#38bdf8',
            borderRadius: 10,
            shadowColor: '#38bdf8',
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.5,
            shadowRadius: 5,
          }}
        />
      </View>

      {/* Question Card */}
      <Animated.View
        style={{
          transform: [{ scale: scaleAnim }],
          backgroundColor: '#0f172a',
          padding: 25,
          borderRadius: 25,
          marginBottom: 30,
          borderWidth: 1,
          borderColor: '#1e293b',
          shadowColor: '#38bdf8',
          shadowOpacity: 0.4,
          shadowRadius: 15,
          elevation: 10,
        }}
      >
        <Text
          style={{
            fontSize: 22,
            color: '#f1f5f9',
            fontWeight: 'bold',
          }}
        >
          {current.question}
        </Text>
      </Animated.View>

      {/* Options */}
      {current.options.map((opt, i) => (
        <Pressable
          key={i}
          onPress={() => handleAnswer(opt)}
          style={({ pressed }) => ({
            backgroundColor: pressed ? '#1e293b' : '#0f172a',
            padding: 18,
            borderRadius: 20,
            marginBottom: 15,
            borderWidth: 1,
            borderColor: '#334155',
            shadowColor: pressed ? '#38bdf8' : '#000',
            shadowOpacity: 0.4,
            shadowRadius: 5,
            elevation: pressed ? 8 : 3,
          })}
        >
          <Text style={{ color: '#e2e8f0', fontSize: 16 }}>{opt}</Text>
        </Pressable>
      ))}

      {/* Score Preview */}
      <View
        style={{
          marginTop: 25,
          alignItems: 'center',
          padding: 15,
          backgroundColor: '#0f172a',
          borderRadius: 20,
          borderWidth: 1,
          borderColor: '#1e293b',
          shadowColor: '#38bdf8',
          shadowOpacity: 0.3,
          shadowRadius: 10,
          elevation: 8,
        }}
      >
        <Text style={{ color: '#64748b', fontSize: 16 }}>Current Score</Text>
        <Text
          style={{
            color: '#38bdf8',
            fontSize: 28,
            fontWeight: 'bold',
            marginTop: 5,
          }}
        >
          {score}
        </Text>
      </View>
    </View>
  );
}