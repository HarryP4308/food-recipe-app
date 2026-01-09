import { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList } from "react-native";
import { MealAPI } from "../../services/mealAPI";
import { useDebounce } from "../../hooks/useDebounce";
import { searchStyles, createSearchStyles } from "../../assets/styles/search.styles";
import { useTheme } from "../../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import RecipeCard from "../../components/RecipeCard";
import LoadingSpinner from "../../components/LoadingSpinner";
import { useRouter } from "expo-router";
import { Image } from "expo-image";
import { createHomeStyles } from "../../assets/styles/home.styles";

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [featuredRecipe, setFeaturedRecipe] = useState(null);
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const router = useRouter();
  useEffect(() => {
    const loadFeaturedRecipe = async () => {
      try {
        const featuredMeal = await MealAPI.getRandomMeal();
        const transformedFeatured = MealAPI.transformMealData(featuredMeal);
        setFeaturedRecipe(transformedFeatured);
      } catch (error) {
        console.error("Error loading featured recipe:", error);
      }
    };

    loadFeaturedRecipe();
  }, []);
  

  const performSearch = async (query) => {
    // if no search query
    if (!query.trim()) {
      const randomMeals = await MealAPI.getRandomMeals(12);
      return randomMeals
        .map((meal) => MealAPI.transformMealData(meal))
        .filter((meal) => meal !== null);
    }

    // search by name first, then by ingredient if no results

    const nameResults = await MealAPI.searchMealsByName(query);
    let results = nameResults;

    if (results.length === 0) {
      const ingredientResults = await MealAPI.filterByIngredient(query);
      results = ingredientResults;
    }

    return results
      .slice(0, 12)
      .map((meal) => MealAPI.transformMealData(meal))
      .filter((meal) => meal !== null);
  };

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const results = await performSearch("");
        setRecipes(results);
      } catch (error) {
        console.error("Error loading initial data:", error);
      } finally {
        setInitialLoading(false);
      }
    };

    loadInitialData();
  }, []);

  useEffect(() => {
    if (initialLoading) return;

    const handleSearch = async () => {
      setLoading(true);

      try {
        const results = await performSearch(debouncedSearchQuery);
        setRecipes(results);
      } catch (error) {
        console.error("Error searching:", error);
        setRecipes([]);
      } finally {
        setLoading(false);
      }
    };

    handleSearch();
  }, [debouncedSearchQuery, initialLoading]);

  const { theme } = useTheme();
  const styles = createSearchStyles(theme);
  const home = createHomeStyles(theme);

  if (initialLoading) return <LoadingSpinner message="Searching 🐟🦆..." />;

  return (
    <View style={styles.container}>
      
     {/* FEATURED SECTION */}
            {featuredRecipe && (
              <View style={home.featuredSection}>
                <TouchableOpacity
                  style={home.featuredCard}
                  activeOpacity={0.9}
                  onPress={() => router.push(`/recipe/${featuredRecipe.id}`)}
                >
                    <View style={home.featuredImageContainer}>
                    <Image
                      source={{ uri: featuredRecipe.image }}
                      style={home.featuredImage}
                      contentFit="cover"
                      transition={500}
                    />
                    <View style={home.featuredOverlay}>
                      <View style={home.featuredBadge}>
                        <Text style={home.featuredBadgeText}>Featured</Text>
                      </View>

                      <View style={home.featuredContent}>
                        <Text style={home.featuredTitle} numberOfLines={2}>
                          {featuredRecipe.title}
                        </Text>

                        <View style={home.featuredMeta}>
                          <View style={home.metaItem}>
                            <Ionicons name="time-outline" size={16} color={theme.white} />
                            <Text style={home.metaText}>{featuredRecipe.cookTime}</Text>
                          </View>
                          <View style={home.metaItem}>
                            <Ionicons name="people-outline" size={16} color={theme.white} />
                            <Text style={home.metaText}>{featuredRecipe.servings}</Text>
                          </View>
                          {featuredRecipe.area && (
                            <View style={home.metaItem}>
                              <Ionicons name="location-outline" size={16} color={theme.white} />
                              <Text style={home.metaText}>{featuredRecipe.area}</Text>
                            </View>
                          )}
                        </View>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
            )}

        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Ionicons
              name="search"
              size={20}
              color={theme.textLight}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search recipes, ingredients..."
              placeholderTextColor={theme.textLight}
              value={searchQuery}
              onChangeText={setSearchQuery}
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery("")} style={styles.clearButton}>
                <Ionicons name="close-circle" size={20} color={theme.textLight} />
              </TouchableOpacity>
            )}
          </View>
        </View>

      <View style={styles.resultsSection}>
          <View style={styles.resultsHeader}>
            <Text style={styles.resultsTitle}>
            {searchQuery ? `Results for "${searchQuery}"` : "Popular Recipes"}
          </Text>
            <Text style={styles.resultsCount}>{recipes.length} found</Text>
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <LoadingSpinner message="Searching 🐟🦆🍕🥓..." size="small" />
          </View>
        ) : (
          <FlatList
            data={recipes}
            renderItem={({ item }) => <RecipeCard recipe={item} />}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.recipesGrid}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={<NoResultsFound />}
          />
        )}
      </View>
    </View>
  );
};
export default SearchScreen;

function NoResultsFound() {
  const { theme } = useTheme();
  const styles = createSearchStyles(theme);
  return (
    <View style={styles.emptyState}>
      <Ionicons name="search-outline" size={128} color={theme.textLight} />
      <Text style={styles.emptyTitle}>We couldn't find what you are looking for 😓</Text>
      <Text style={styles.emptyDescription}>
        Try adjusting your search , a few words may be missing 🤷‍♀️
      </Text>
    </View>
  );
}
