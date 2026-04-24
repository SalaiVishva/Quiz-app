import {
  View,
  TextInput,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useState } from "react";
import { auth } from "./firebaseConfig/firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🔥 Focus states
  const [emailFocus, setEmailFocus] = useState(false);
  const [passwordFocus, setPasswordFocus] = useState(false);

  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/");
    } catch (e) {
      if (e.code === "auth/user-not-found") {
        setError("No user found. Please signup first");
      } else if (e.code === "auth/wrong-password") {
        setError("Incorrect password. Try again");
      } else if (e.code === "auth/invalid-email") {
        setError("Invalid email format");
      } else {
        setError(e.message);
      }
    }

    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      {/* Email */}
      <TextInput
        placeholder="Enter Email"
        placeholderTextColor="#888"
        value={email}
        onChangeText={setEmail}
        style={[
          styles.input,
          { borderColor: emailFocus ? "#38bdf8" : "#334155" },
        ]}
        onFocus={() => setEmailFocus(true)}
        onBlur={() => setEmailFocus(false)}
      />

      {/* Password */}
      <View
        style={[
          styles.passwordContainer,
          { borderColor: passwordFocus ? "#38bdf8" : "#334155" },
        ]}
      >
        <TextInput
          placeholder="Enter Password"
          placeholderTextColor="#888"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          style={styles.passwordInput}
          onFocus={() => setPasswordFocus(true)}
          onBlur={() => setPasswordFocus(false)}
        />

        <Pressable onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? "eye-off" : "eye"}
            size={22}
            color="#94a3b8"
          />
        </Pressable>
      </View>

      {/* Error */}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {/* Button */}
      <Pressable
        onPress={handleLogin}
        style={({ pressed }) => ({
          backgroundColor: pressed ? "#0ea5e9" : "#38bdf8",
          padding: 15,
          borderRadius: 15,
          alignItems: "center",
          marginTop: 10,
          opacity: loading ? 0.7 : 1,
        })}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#000" />
        ) : (
          <Text style={{ color: "#000", fontWeight: "bold", fontSize: 16 }}>
            Login
          </Text>
        )}
      </Pressable>

      {/* Link */}
      <Text style={styles.link} onPress={() => router.push("/signup")}>
        New user? Signup here
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#020617",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 40,
    textAlign: "center",
    color: "#38bdf8",
  },

  input: {
    borderWidth: 1,
    padding: 18,
    marginBottom: 20,
    borderRadius: 15,
    fontSize: 16,
    backgroundColor: "#0f172a",
    color: "#fff",
    borderColor: "#334155",

    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 20,
    backgroundColor: "#0f172a",
    borderColor: "#334155",

    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },

  passwordInput: {
    flex: 1,
    paddingVertical: 18,
    fontSize: 16,
    color: "#fff",
  },

  error: {
    color: "#ef4444",
    marginBottom: 10,
    textAlign: "center",
    fontSize: 14,
  },

  link: {
    marginTop: 20,
    textAlign: "center",
    color: "#38bdf8",
    fontSize: 16,
    fontWeight: "500",
  },
});