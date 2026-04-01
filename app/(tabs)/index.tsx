import { View, Text, Pressable, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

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
          backgroundColor: 'rgba(0,0,0,0.6)', // dark overlay
          padding: 20,
        }}
      >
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