import { View, TextInput, Text, StyleSheet, Pressable } from "react-native";
import { useState } from "react";
import { auth } from "./firebaseConfig/firebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [emailFocus, setEmailFocus] = useState(false);
  const [passwordFocus, setPasswordFocus] = useState(false);

  const router = useRouter();

  const handleSignup = async () => {
    setMsg("");

    if (!email || !password) {
      setMsg("Please fill all fields");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setMsg("Account created successfully 🎉");

      setTimeout(() => {
        router.replace("/");
      }, 1000);
    } catch (e) {
      if (e.code === "auth/email-already-in-use") {
        setMsg("Already account exists, try login");
      } else if (e.code === "auth/weak-password") {
        setMsg("Password must be at least 6 characters");
      } else {
        setMsg(e.message);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      {/* Email */}
      <TextInput
        placeholder="Enter Email"
        placeholderTextColor="#888"
        value={email}
        onChangeText={setEmail}
        style={[
          styles.input,
          emailFocus && styles.inputFocused   // ✅ unified focus
        ]}
        onFocus={() => setEmailFocus(true)}
        onBlur={() => setEmailFocus(false)}
      />

      {/* Password */}
      <View
        style={[
          styles.passwordContainer,
          passwordFocus && styles.inputFocused   // ✅ same style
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

      {/* Message */}
      {msg ? <Text style={styles.msg}>{msg}</Text> : null}

      {/* Button */}
      <Pressable
        onPress={handleSignup}
        style={({ pressed }) => ({
          backgroundColor: pressed ? "#0ea5e9" : "#38bdf8",
          padding: 15,
          borderRadius: 15,
          alignItems: "center",
          marginTop: 10,
        })}
      >
        <Text style={{ color: "#000", fontWeight: "bold", fontSize: 16 }}>
          Signup
        </Text>
      </Pressable>

      {/* Link */}
      <Text style={styles.link} onPress={() => router.push("/login")}>
        Already user? Login here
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
    letterSpacing: 1,
  },

  input: {
    borderWidth: 1.5,   // ✅ same thickness
    padding: 18,
    marginBottom: 20,
    borderRadius: 15,
    fontSize: 16,
    backgroundColor: "#0f172a",
    color: "#fff",
    borderColor: "#334155",
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,   // ✅ same thickness
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 20,
    backgroundColor: "#0f172a",
    borderColor: "#334155",
  },

  passwordInput: {
    flex: 1,
    paddingVertical: 18,
    fontSize: 16,
    color: "#fff",
  },

  inputFocused: {
    borderColor: "#38bdf8",   // ✅ highlight color
  },

  msg: {
    marginBottom: 10,
    color: "#22c55e",
    textAlign: "center",
    fontSize: 15,
    fontWeight: "500",
  },

  link: {
    marginTop: 25,
    textAlign: "center",
    color: "#38bdf8",
    fontSize: 16,
    fontWeight: "500",
  },
});