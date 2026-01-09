import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Image } from "expo-image";
import { homeStyles, createHomeStyles } from "../assets/styles/home.styles";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";


export default function CategoryFilter({ categories, selectedCategory, onSelectCategory }) {
  const { theme } = useTheme();
  const styles = createHomeStyles(theme);

  return (
    <View style={styles.categoryFilterContainer}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryFilterScrollContent}
      >
        {categories.map((category) => {
          const isSelected = selectedCategory === category.name;
          return (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                isSelected && styles.selectedCategory,
                { backgroundColor: isSelected ? theme.primary : theme.card, borderColor: isSelected ? theme.primary : theme.textLight },
              ]}
              onPress={() => onSelectCategory(category.name)}
              activeOpacity={0.7}
            >
              <Image
                source={{ uri: category.image }}
                style={[styles.categoryImage, isSelected && styles.selectedCategoryImage, { backgroundColor: theme.border }]}
                contentFit="cover"
                transition={500}
              />
              <Text style={[styles.categoryText, isSelected && styles.selectedCategoryText, { color: isSelected ? theme.white : theme.text }]}> 
                <Ionicons name="restaurant" size={20} color={isSelected ? theme.white : theme.text} /> {" "}{category.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
