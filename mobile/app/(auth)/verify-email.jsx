import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  View,
  Text,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Image } from "expo-image";
import { useTheme } from "../../context/ThemeContext";
import { createAuthStyles } from "../../assets/styles/auth.styles";

const VerifyEmail = ({
  email,
  password,
  signUp,
  signIn,
  setActive,
  setSignInActive,
  signInLoaded,
  onBack,
}) => {
  const router = useRouter();
  const { theme } = useTheme();
  const styles = createAuthStyles(theme);

  const [code, setCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleVerification = async () => {
    if (!code) return;

    setLoading(true);
    try {
      const attempt = await signUp.attemptEmailAddressVerification({ code });
      console.log("VERIFY RESPONSE:", attempt);

      if (attempt.status === "complete") {
        if (attempt.createdSessionId) {
          await setActive({ session: attempt.createdSessionId });
          router.replace("/");
          return;
        }

        // no session → auto sign in with password
        if (password && signInLoaded) {
          const res = await signIn.create({
            identifier: email,
            password,
          });

          if (res.status === "complete" && res.createdSessionId) {
            await setSignInActive({ session: res.createdSessionId });
            router.replace("/");
            return;
          }
        }

        router.push("/(auth)/sign-in");
        return;
      }

      Alert.alert("Verification failed", "Incorrect code.");
    } catch (err) {
      const code = err?.errors?.[0]?.code;

      if (code === "verification_already_verified") {
        router.push("/(auth)/sign-in");
        return;
      }

      Alert.alert(
        "Error",
        err?.errors?.[0]?.message || "Unable to verify email"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.imageContainer}>
            <Image
              source={require("../../assets/images/pngegg.png")}
              style={styles.image}
              contentFit="contain"
            />
          </View>

          <Text style={styles.title}>Verify Your Email</Text>
          <Text style={styles.subtitle}>
            We sent a verification code to {email}
          </Text>

          <View style={styles.formContainer}>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.textInput}
                placeholder="Enter verification code"
                placeholderTextColor={theme.textLight}
                value={code}
                onChangeText={setCode}
                keyboardType="number-pad"
              />
            </View>

            <TouchableOpacity
              style={[styles.authButton, loading && styles.buttonDisabled]}
              onPress={handleVerification}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? "Verifying..." : "Verify Email"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.linkContainer} onPress={onBack}>
              <Text style={styles.linkText}>
                <Text style={styles.link}>Back to Sign Up</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default VerifyEmail;
