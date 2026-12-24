import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import {
  useFonts,
  Nunito_400Regular,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
} from "@expo-google-fonts/nunito";

import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import { useState } from "react";
import { Link, useRouter } from "expo-router";

export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [focusedInput, setFocusedInput] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");
  const router = useRouter();

  const [fontsLoaded] = useFonts({
    Nunito_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const handleSignUp = () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert("Error", "All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    Alert.alert("Success", "Your form is valid!");
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView contentContainerStyle={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Image
              source={require("../../assets/osler_logo.png")}
              style={styles.logo}
            />

            <Text style={styles.title}>Sign Up for Free</Text>

            <Text style={styles.subtitle}>Sign Up for 1 minute for free!</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* Email */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email Address</Text>

              <View
                style={[
                  styles.inputBox,
                  focusedInput === "email" && styles.focusedInput,
                ]}
              >
                <Ionicons name="mail-outline" size={23} color="#222" />

                <TextInput
                  placeholder="Enter your email"
                  style={styles.input}
                  value={email}
                  onChangeText={(email) => setEmail(email)}
                  onFocus={() => setFocusedInput("email")}
                  onBlur={() => setFocusedInput("")}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>

              <View
                style={[
                  styles.inputBox,
                  focusedInput === "password" && styles.focusedInput,
                ]}
              >
                <Ionicons name="lock-closed-outline" size={23} color="#222" />

                <TextInput
                  placeholder="Enter your password"
                  style={styles.input}
                  value={password}
                  onChangeText={(password) => setPassword(password)}
                  onFocus={() => setFocusedInput("password")}
                  onBlur={() => setFocusedInput("")}
                  secureTextEntry={!showPassword}
                />

                <Pressable onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons
                    name={showPassword ? "eye-outline" : "eye-off-outline"}
                    size={23}
                    color="#999"
                  />
                </Pressable>
              </View>
            </View>

            {/* Confirm Password */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password Confirmation</Text>

              <View
                style={[
                  styles.inputBox,
                  focusedInput === "confirmPassword" && styles.focusedInput,
                ]}
              >
                <Ionicons name="lock-closed-outline" size={23} color="#222" />

                <TextInput
                  placeholder="Enter password again"
                  style={styles.input}
                  value={confirmPassword}
                  onChangeText={(confirmPassword) =>
                    setconfirmPassword(confirmPassword)
                  }
                  onFocus={() => setFocusedInput("confirmPassword")}
                  onBlur={() => setFocusedInput("")}
                  secureTextEntry={!showConfirmPassword}
                />

                <Pressable
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  <Ionicons
                    name={
                      showConfirmPassword ? "eye-outline" : "eye-off-outline"
                    }
                    size={23}
                    color="#999"
                  />
                </Pressable>
              </View>
            </View>

            {/* Sign In Button */}
            <Pressable style={styles.signInButton} onPress={handleSignUp}>
              <Text style={styles.buttonText}>Sign Up</Text>
              <Ionicons name="arrow-forward" size={25} color="white" />
            </Pressable>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Already have an account?{" "}
              <Text style={styles.greenText} onPress={() => router.back()}>
                Sign Ip.
              </Text>{" "}
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8F8",
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingBottom: 30,
  },

  // Header
  header: {
    alignItems: "center",
    marginTop: 45,
  },

  logo: {
    width: 60,
    height: 60,
  },

  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#202020",
    marginTop: 25,
    fontFamily: "Nunito_800ExtraBold",
  },

  subtitle: {
    fontFamily: "Nunito_400Regular",
    fontSize: 16,
    color: "#777",
    marginTop: 12,
  },

  // Form
  form: {
    marginTop: 48,
  },

  inputContainer: {
    marginBottom: 25,
  },

  label: {
    fontFamily: "Nunito_700Bold",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 10,
    color: "#222",
  },

  inputBox: {
    fontFamily: "Nunito_400Regular",
    height: 60,
    backgroundColor: "#fff",
    borderRadius: 22,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    elevation: 2,
    borderWidth: 1.5,
    borderColor: "#E5E5E5",
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },

  // Sign In Button
  signInButton: {
    height: 62,
    backgroundColor: "#80C900",
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
    marginTop: 5,
  },

  buttonText: {
    fontFamily: "Nunito_700Bold",
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },

  // Social Login
  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 15,
    marginTop: 42,
  },

  socialButton: {
    width: 65,
    height: 65,
    borderWidth: 1,
    borderColor: "#CCC",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  // Footer
  footer: {
    fontFamily: "Nunito_400Regular",
    alignItems: "center",
    marginTop: 35,
    gap: 15,
  },

  footerText: {
    fontSize: 14,
    color: "#222",
  },

  greenText: {
    fontFamily: "Nunito_600SemiBold",
    color: "#80C900",
    fontSize: 14,
  },

  focusedInput: {
    borderWidth: 1.5,
    borderColor: "#80C900",
    boxShadow: "0px 0px 8px 2px rgba(128, 201, 0, 0.35)",
  },
});
