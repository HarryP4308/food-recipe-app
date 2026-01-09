import { useRouter } from "expo-router";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { favoritesStyles, createFavoritesStyles } from "@/assets/styles/favorites.styles";

function NoFavoritesFound() {
  const router = useRouter();

  const { theme } = useTheme();
  const styles = createFavoritesStyles(theme);

  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyIconContainer}>
        <Ionicons name="heart-outline" size={80} color={theme.textLight} />
      </View>
      <Text style={styles.emptyTitle}>No favorites yet</Text>
      <TouchableOpacity style={styles.exploreButton} onPress={() => router.push("/") }>
        <Ionicons name="search" size={18} color={theme.white} />
        <Text style={styles.exploreButtonText}>Explore Recipes</Text>
      </TouchableOpacity>
    </View>
  );
}

export default NoFavoritesFound;
