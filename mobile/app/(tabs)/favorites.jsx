import { View, Text, FlatList, Alert } from "react-native";
import { useUser } from "@clerk/clerk-expo";
import { useEffect, useState} from "react";
import { API_URL } from "../../constants/api";
import { createFavoritesStyles } from "../../assets/styles/favorites.styles";
import RecipeCard from "../../components/RecipeCard";
import NoFavoritesFound from "../../components/NoFavoritesFound";
import LoadingSpinner from "../../components/LoadingSpinner";
import { useTheme } from "../../context/ThemeContext";

const FavoritesScreen = () => {
  const { user } = useUser();
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { theme } = useTheme();
  const styles = createFavoritesStyles(theme);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const response = await fetch(`${API_URL}/favorites/${user.id}`);
        if (!response.ok) throw new Error("Failed to fetch favorites");

        const favorites = await response.json();

        // transform the data to match the RecipeCard component's expected format
        const transformedFavorites = favorites.map((favorite) => ({
          ...favorite,
          id: favorite.recipeId,
        }));

        setFavoriteRecipes(transformedFavorites);
      } catch (error) {
        console.log("Error loading favorites", error);
        Alert.alert("Error", "Failed to load favorites");
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();
  }, [user.id]);

  if (loading) return <LoadingSpinner message="Loading your favorites..." />;

  const renderFavoritesItem = ({ item }) => <RecipeCard recipe={item} />;

  const headerComponent = (
    <View style={styles.header}>
      <Text style={styles.title}>Favorites</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={favoriteRecipes}
        renderItem={renderFavoritesItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.recipesGrid}
        ListHeaderComponent={headerComponent}
        ListEmptyComponent={<NoFavoritesFound />}
        scrollEnabled={true}
      />
    </View>
  );
};
export default FavoritesScreen;
