import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { recipeCardStyles } from "../assets/styles/home.styles";
import { useTheme } from "../context/ThemeContext";

export default function RecipeCard({ recipe }) {
  const router = useRouter();
  const { theme } = useTheme();

  return (
    <TouchableOpacity
      style={[recipeCardStyles.container, { backgroundColor: theme.card }]}
      onPress={() => router.push(`/recipe/${recipe.id}`)}
      activeOpacity={0.8}
    >
      <View style={recipeCardStyles.imageContainer}>
        <Image
          source={{ uri: recipe.image }}
          style={[recipeCardStyles.image, { backgroundColor: theme.border }]}
          contentFit="cover"
          transition={300}
        />
      </View>

      <View style={recipeCardStyles.content}>
        <Text style={[recipeCardStyles.title, { color: theme.text }]} numberOfLines={2}>
          {recipe.title}
        </Text>
        {recipe.description && (
          <Text style={[recipeCardStyles.description, { color: theme.textLight }]} numberOfLines={10}>
            {recipe.description}
          </Text>
        )}

        <View style={recipeCardStyles.footer}>
          {recipe.cookTime && (
            <View style={recipeCardStyles.timeContainer}>
              <Ionicons name="time-outline" size={20} color={theme.textLight} />
              <Text style={[recipeCardStyles.timeText, { color: theme.textLight }]}>{recipe.cookTime}</Text>
            </View>
          )}
          {recipe.servings && (
            <View style={recipeCardStyles.servingsContainer}>
              <Ionicons name="people-outline" size={20} color={theme.textLight} />
              <Text style={[recipeCardStyles.servingsText, { color: theme.textLight }]}>{recipe.servings}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}
