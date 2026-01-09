import React, { useEffect, useState } from "react";
import { View, Text, FlatList, RefreshControl, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { MealAPI } from "../../services/mealAPI";
import RecipeCard from "../../components/RecipeCard";
import { createHomeStyles } from "../../assets/styles/home.styles";
import LoadingSpinner from "../../components/LoadingSpinner";
import { useTheme } from "../../context/ThemeContext";

const CategoryScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const categoryId = params.id;

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { theme } = useTheme();
  const styles = createHomeStyles(theme);

  const loadCategoryRecipes = async () => {
    try {
      setLoading(true);
      const meals = await MealAPI.filterByCategory(categoryId);
      const transformedMeals = meals
        .map((meal) => MealAPI.transformMealData(meal))
        .filter((meal) => meal !== null);
      setRecipes(transformedMeals);
    } catch (error) {
      console.error("Error loading category recipes:", error);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadCategoryRecipes();
    setRefreshing(false);
  };

  useEffect(() => {
    if (categoryId) {
      loadCategoryRecipes();
    }
  }, [categoryId]);

  if (loading && !refreshing) {
    return <LoadingSpinner message={`Loading ${categoryId} recipes...`} size="large" />;
  }

  return (
    <View style={styles.container}>
      {/* Back button */}
      <View style={{ position: "absolute", top: 16, left: 12, zIndex: 20 }}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: theme.card,
            justifyContent: "center",
            alignItems: "center",
            shadowColor: theme.shadow,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 6,
            elevation: 4,
          }}
        >
          <Ionicons name="arrow-back" size={22} color={theme.text} />
        </TouchableOpacity>
      </View>
      <FlatList
        data={recipes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <RecipeCard recipe={item} />}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={[styles.recipesGrid, { paddingHorizontal: 20 }]}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.primary} />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="earth" size={64} color={theme.textLight} />
            <Text style={[styles.emptyTitle, { color: theme.text }]}>No recipes found</Text>
            <Text style={[styles.emptyDescription, { color: theme.textLight }]}>Try a different category</Text>
          </View>
        }
      />
    </View>
  );
};

export default CategoryScreen;
