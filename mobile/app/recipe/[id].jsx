import { View, Text, Alert, ScrollView, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { useUser } from "@clerk/clerk-expo";
import { API_URL } from "../../constants/api";
import { MealAPI } from "../../services/mealAPI";
import LoadingSpinner from "../../components/LoadingSpinner";
import { Image } from "expo-image";

import { recipeDetailStyles, createRecipeDetailStyles } from "../../assets/styles/recipe-detail.styles";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "../../context/ThemeContext";

import { Ionicons } from "@expo/vector-icons";

const RecipeDetailScreen = () => {
  const { id: recipeId } = useLocalSearchParams();
  const router = useRouter();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [servings, setServings] = useState(null);

  const { user } = useUser();
  const userId = user?.id;

  const { theme } = useTheme();
  const styles = createRecipeDetailStyles(theme);

  useEffect(() => {
    const checkIfSaved = async () => {
      try {
        const response = await fetch(`${API_URL}/favorites/${userId}`);
        const favorites = await response.json();
        const isRecipeSaved = favorites.some((fav) => fav.recipeId === parseInt(recipeId));
        setIsSaved(isRecipeSaved);
      } catch (error) {
        console.error("Error checking if recipe is saved:", error);
      }
    };

    const loadRecipeDetail = async () => {
      setLoading(true);
      try {
        const mealData = await MealAPI.getMealById(recipeId);
        if (mealData) {
          const transformedRecipe = MealAPI.transformMealData(mealData);

          const recipeWithVideo = {
            ...transformedRecipe,
            youtubeUrl: mealData.strYoutube || null,
          };

          setRecipe(recipeWithVideo);
          // initialize user-adjustable servings to the recipe's default
          setServings(transformedRecipe.servings ?? 1);
        }
      } catch (error) {
        console.error("Error loading recipe detail:", error);
      } finally {
        setLoading(false);
      }
    };

    checkIfSaved();
    loadRecipeDetail();
  }, [recipeId, userId]);

  const prepMinutes = servings ? servings * 4 : recipe ? recipe.servings * 4 : null;

  {/*const getYouTubeEmbedUrl = (url) => {
    // example url: https://www.youtube.com/watch?v=mTvlmY4vCug
    const videoId = url.split("v=")[1];
    return `https://www.youtube.com/embed/${videoId}`;
  };*/}

  const handleToggleSave = async () => {
    setIsSaving(true);

    try {
      if (isSaved) {
        // remove from favorites
        const response = await fetch(`${API_URL}/favorites/${userId}/${recipeId}`, {
          method: "DELETE",
        });
        if (!response.ok) throw new Error("Failed to remove recipe");

        setIsSaved(false);
      } else {
        // add to favorites
        const response = await fetch(`${API_URL}/favorites`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId,
            recipeId: parseInt(recipeId),
            title: recipe.title,
            image: recipe.image,
            cookTime: recipe.cookTime,
            servings: recipe.servings,
          }),
        });

        if (!response.ok) throw new Error("Failed to save recipe");
        setIsSaved(true);
      }
    } catch (error) {
      console.error("Error toggling recipe save:", error);
      Alert.alert("Error", `Something went wrong. Please try again.`);
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading recipe details..." />;

  return (
    <View style={recipeDetailStyles.container}>
      <ScrollView>
        
        {/* HEADER */}

        <View style={recipeDetailStyles.headerContainer}>
          <View style={recipeDetailStyles.imageContainer}>
             {recipe?.image && (
               <Image
                 source={{ uri: recipe.image }}
                 style={recipeDetailStyles.headerImage}
                 contentFit="cover"
               />
             )}
          </View>

          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.5)", "rgba(0,0,0,0.9)"]}
            style={recipeDetailStyles.gradientOverlay}
          />

          <View style={styles.floatingButtons}>
            <TouchableOpacity
              style={styles.floatingButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color={theme.white} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.floatingButton,
                { backgroundColor: isSaving ? theme.gray : theme.primary },
              ]}
              onPress={handleToggleSave}
              disabled={isSaving}
            >
              <Ionicons
                name={isSaving ? "hourglass" : isSaved ? "bookmark" : "bookmark-outline"}
                size={24}
                color={theme.white}
              />
            </TouchableOpacity>
          </View>

          {/* Title Section */}
          <View style={styles.titleSection}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{recipe.category}</Text>
            </View>
            <Text style={styles.recipeTitle}>{recipe.title}</Text>
            {recipe.area && (
              <View style={styles.locationRow}>
                <Ionicons name="location" size={16} color={theme.white} />
                <Text style={styles.locationText}>{recipe.area} Cuisine</Text>
              </View>
            )}
          </View>
        </View>
            
        <View style={styles.contentSection}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleToggleSave}
            disabled={isSaving}
          >
            <LinearGradient
              colors={[theme.primary, theme.primary + "CC"]}
              style={styles.buttonGradient}
            >
              <Ionicons name="star" size={20} color={theme.white} />
              <Text style={styles.buttonText}>
                {isSaved ? "Remove from Favorites" : "Add to Favorites"}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* QUICK STATS */}
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <LinearGradient
                colors={[theme.primary, theme.shadow]}
                style={styles.statIconContainer}
              >
                <Ionicons name="time" size={30} color={theme.textLight} />
              </LinearGradient>
              <Text style={styles.statValue}>{prepMinutes ? `${prepMinutes} mins` : (recipe.cookTime || '—')}</Text>
              <Text style={styles.statLabel}>Prep Time</Text>
            </View>

            <View style={styles.statCard}>
              <LinearGradient
                colors={[theme.primary, theme.shadow]}
                style={styles.statIconContainer}
              >
                <Ionicons name="people" size={20} color={theme.textLight} />
              </LinearGradient>
                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
                  <TouchableOpacity
                    onPress={() => setServings((s) => Math.max(1, (s ?? recipe.servings ?? 1) - 1))}
                    style={{ padding: 6 }}
                  >
                    <Ionicons name="remove" size={20} color={theme.primary} />
                  </TouchableOpacity>

                  <Text style={styles.statValue}>{servings ?? recipe.servings}</Text>

                  <TouchableOpacity
                    onPress={() => setServings((s) => (s ?? recipe.servings ?? 1) + 1)}
                    style={{ padding: 6 }}
                  >
                    <Ionicons name="add" size={20} color={theme.primary} />
                  </TouchableOpacity>
                </View>
                <Text style={styles.statLabel}>Servings</Text>
            </View>
          </View>

          {/* INGREDIENTS SECTION */}
          <View style={recipeDetailStyles.sectionContainer}>
            <View style={recipeDetailStyles.sectionTitleRow}>
              <LinearGradient
                colors={[theme.primary, theme.card]}
                style={styles.sectionIcon}
              >
                <Ionicons name="list" size={16} color={theme.white} />
              </LinearGradient>
              <Text style={styles.sectionTitle}>Ingredients</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>{recipe.ingredients.length}</Text>
              </View>
            </View>

            <View style={styles.ingredientsGrid}>
              {recipe.ingredients.map((ingredient, index) => (
                <View key={index} style={styles.ingredientCard}>
                  <View style={styles.ingredientNumber}>
                    <Text style={styles.ingredientNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.ingredientText}>{ingredient}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* INSTRUCTIONS SECTION */}
          <View style={recipeDetailStyles.sectionContainer}>
            <View style={recipeDetailStyles.sectionTitleRow}>
              <LinearGradient
                colors={[theme.shadow, theme.textLight]}
                style={styles.sectionIcon}
              >
                <Ionicons name="book" size={16} color={theme.white} />
              </LinearGradient>
              <Text style={styles.sectionTitle}>Instructions</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>{recipe.instructions.length}</Text>
              </View>
            </View>

            <View style={styles.instructionsContainer}>
              {recipe.instructions.map((instruction, index) => (
                <View key={index} style={styles.instructionCard}>
                  <LinearGradient
                    colors={[theme.primary, theme.primary + "CC"]}
                    style={styles.stepIndicator}
                  >
                    <Text style={styles.stepNumber}>{index + 1}</Text>
                  </LinearGradient>
                  <View style={styles.instructionContent}>
                    <Text style={styles.instructionText}>{instruction}</Text>
                    <View style={styles.instructionFooter}>
                      <Text style={styles.stepLabel}>Step {index + 1}</Text>
                      <TouchableOpacity style={styles.completeButton}>
                        <Ionicons name="checkmark" size={16} color={theme.primary} />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>

          
        </View>
      </ScrollView>
    </View>
  );
};

export default RecipeDetailScreen;
