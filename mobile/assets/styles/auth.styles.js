import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "../../constants/colors";
import { useFonts } from "expo-font";
import { FONTS } from "../../constants/font";
const { height } = Dimensions.get("window");

export function font(){
    const[fontsloaded] = useFonts({
        'Brownie': require('../fonts/BrownieStencil-8O8MJ.ttf'),
        'Cabal': require('../fonts/Cabal-w5j3.ttf'),
        'CabalBold': require('../fonts/CabalBold-78yP.ttf')
    }
    );
    if(!fontsloaded) return null;
    
}
export const authStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  imageContainer: {
    height: height * 0.3,
    marginBottom: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 320,
    height: 320,
  },
  title: {
    fontFamily: FONTS.Cabal,
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.text,
    textAlign: "center",
    marginBottom: 40,
  },
  subtitle: {
    fontFamily: FONTS.Cabal,
    fontSize: 16,
    color: COLORS.textLight,
    textAlign: "center",
    marginBottom: 30,
  },
  formContainer: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: 20,
    position: "relative",
  },
  textInput: {
    fontSize: 16,
    fontFamily: FONTS.Cabal,
    color: COLORS.text,
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: COLORS.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  eyeButton: {
    position: "absolute",
    right: 16,
    top: 16,
    padding: 4,
  },
  authButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 12,
    marginTop: 20,
    marginBottom: 30,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    fontFamily: FONTS.Cabal,
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.white,
    textAlign: "center",
  },
  linkContainer: {
    alignItems: "center",
    paddingBottom: 20,
  },
  linkText: {
    fontFamily: FONTS.Cabal,
    fontSize: 16,
    color: COLORS.textLight,
  },
  link: {
    color: COLORS.primary,
    fontWeight: "600",
  },
});

export const createAuthStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    keyboardView: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: 24,
      paddingTop: 40,
    },
    imageContainer: {
      height: height * 0.3,
      marginBottom: 30,
      justifyContent: "center",
      alignItems: "center",
    },
    image: {
      width: 320,
      height: 320,
    },
    title: {
      fontFamily: FONTS.Cabal,
      fontSize: 28,
      fontWeight: "bold",
      color: theme.text,
      textAlign: "center",
      marginBottom: 40,
    },
    subtitle: {
      fontFamily: FONTS.Cabal,
      fontSize: 16,
      color: theme.textLight,
      textAlign: "center",
      marginBottom: 30,
    },
    formContainer: {
      flex: 1,
    },
    inputContainer: {
      marginBottom: 20,
      position: "relative",
    },
    textInput: {
      fontSize: 16,
      fontFamily: FONTS.Cabal,
      color: theme.text,
      paddingVertical: 16,
      paddingHorizontal: 20,
      backgroundColor: theme.background,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.border,
    },
    eyeButton: {
      position: "absolute",
      right: 16,
      top: 16,
      padding: 4,
    },
    authButton: {
      backgroundColor: theme.primary,
      paddingVertical: 18,
      borderRadius: 12,
      marginTop: 20,
      marginBottom: 30,
    },
    buttonDisabled: {
      opacity: 0.7,
    },
    buttonText: {
      fontFamily: FONTS.Cabal,
      fontSize: 16,
      fontWeight: "600",
      color: theme.white,
      textAlign: "center",
    },
    linkContainer: {
      alignItems: "center",
      paddingBottom: 20,
    },
    linkText: {
      fontFamily: FONTS.Cabal,
      fontSize: 16,
      color: theme.textLight,
    },
    link: {
      color: theme.primary,
      fontWeight: "600",
    },
  });
