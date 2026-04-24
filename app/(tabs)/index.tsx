import { View, Text, Pressable, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { auth } from '../firebaseConfig/firebaseConfig';
import { signOut } from 'firebase/auth';

export default function HomeScreen() {
  const router = useRouter();
  
  const handleLogout = async () => {
    await signOut(auth);
    router.replace('/login');
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b' }}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(0,0,0,0.6)',
          padding: 20,
        }}
      >
        {/* 🔴 Logout Button (Top Right) */}
        <Pressable
          onPress={handleLogout}
          style={{
            position: 'absolute',
            top: 50,
            right: 20,
            backgroundColor: '#ef4444',
            paddingVertical: 8,
            paddingHorizontal: 15,
            borderRadius: 20,
          }}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>
             Logout
          </Text>
        </Pressable>

        {/* Title */}
        <Text
          style={{
            fontSize: 36,
            fontWeight: 'bold',
            color: '#38bdf8',
            textAlign: 'center',
            marginBottom: 20,
          }}
        >
          🎓 Quiz App
        </Text>

        {/* Subtitle */}
        <Text
          style={{
            fontSize: 18,
            color: '#e2e8f0',
            textAlign: 'center',
            marginBottom: 40,
          }}
        >
          Test your knowledge and have fun!
        </Text>

        {/* Start Quiz Button */}
        <Pressable
          onPress={() => router.push('/Quiz')}
          style={({ pressed }) => ({
            backgroundColor: pressed ? '#0ea5e9' : '#38bdf8',
            paddingVertical: 15,
            paddingHorizontal: 50,
            borderRadius: 30,
            shadowColor: '#38bdf8',
            shadowOpacity: 0.5,
            shadowRadius: 10,
            elevation: 10,
          })}
        >
          <Text
            style={{
              color: '#000',
              fontSize: 18,
              fontWeight: 'bold',
            }}
          >
            🚀 Start Quiz
          </Text>
        </Pressable>

        {/* Footer */}
        <Text
          style={{
            marginTop: 60,
            color: '#94a3b8',
            fontSize: 12,
            textAlign: 'center',
          }}
        >
          Made with Quiz by You
        </Text>
      </View>
    </ImageBackground>
  );
}