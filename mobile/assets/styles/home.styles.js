import { StyleSheet, Dimensions } from "react-native";
import { COLORS } from "../../constants/colors";
import {font} from "../../constants/font";

const { width } = Dimensions.get("window");
const cardWidth = (width - 50) / 2;



export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  welcomeSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  welcomeText: {
    fontFamily: 'Cabal',
    fontSize: 32,
    fontWeight: "800",
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  featuredSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  featuredCard: {
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: COLORS.card,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 12,
  },
  featuredImageContainer: {
    height: 240,
    backgroundColor: COLORS.primary,
    position: "relative",
  },
  featuredImage: {
    width: "100%",
    height: "100%",
  },
  featuredOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "space-between",
    padding: 20,
  },
  featuredBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  featuredBadgeText: {
    fontFamily: 'Cabal',
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "600",
  },
  featuredContent: {
    justifyContent: "flex-end",
  },
  featuredTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.white,
    marginBottom: 12,
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  featuredMeta: {
   flexDirection: "row", 
    alignItems: "center",
    gap: 15,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 14,
    color: COLORS.white,
    fontWeight: "600",
  },
  recipesSection: {
    marginHorizontal: 20,
    marginTop: 300,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: 'Cabal',
    fontSize: 30,
    fontWeight: "100",
    color: COLORS.text,
    letterSpacing: 0.5,
    textAlign: "center",
  },
  recipesGrid: {
    gap: 16,
  },
  row: {
    justifyContent: "space-between",
    gap: 16,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    
    fontFamily: 'Cabal',
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: "center",
  },
  categoryFilterContainer: {
    marginVertical: 16,
  },
  categoryFilterScrollContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  categoryButton: {
    height: 500,
    flexDirection: "column",
    alignItems: "center",
    marginInline: 40,
    paddingTop: 15,
    justifyContent: "center",
    backgroundColor: COLORS.card,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
    borderWidth: 0.5,
    borderColor: COLORS.textLight,
    minWidth: 80,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedCategory: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    shadowOpacity: 0.15,
  },
  categoryImage: {
    width: 180,
    height: 180,
    borderRadius: 75,
    marginBottom: 4,
    backgroundColor: COLORS.border,
  },
  selectedCategoryImage: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  categoryText: {
    
    fontFamily: 'Cabal',
    fontSize: 30,
    fontWeight: "250",
    color: COLORS.text,
    textAlign: "center",
  },
  selectedCategoryText: {
    color: COLORS.white,
  },
});

export const recipeCardStyles = StyleSheet.create({
  container: {
    width: cardWidth,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
    overflow: "hidden",
  },
  imageContainer: {
    position: "relative",
    height: 140,
  },
  image: {
    width: "100%",
    height: "100%",
    backgroundColor: COLORS.border,
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 4,
    lineHeight: 20,
  },
  description: {
    fontSize: 12,
    color: COLORS.textLight,
    marginBottom: 8,
    lineHeight: 16,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  timeText: {
    fontSize: 11,
    color: COLORS.textLight,
    marginLeft: 4,
    fontWeight: "500",
  },
  servingsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  servingsText: {
    fontSize: 11,
    color: COLORS.textLight,
    marginLeft: 4,
    fontWeight: "500",
  },
});

// Factory to create themed styles at render-time. Use this to get live-updating styles when theme changes.
export const createHomeStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    scrollContent: {
      paddingBottom: 32,
    },
    welcomeSection: {
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 16,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    welcomeText: {
      fontFamily: "Cabal",
      fontSize: 32,
      fontWeight: "800",
      color: theme.text,
      letterSpacing: -0.5,
    },
    featuredSection: {
      paddingHorizontal: 20,
      marginBottom: 24,
    },
    featuredCard: {
      borderRadius: 24,
      overflow: "hidden",
      backgroundColor: theme.card,
      shadowColor: theme.shadow,
      shadowOffset: {
        width: 0,
        height: 12,
      },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 12,
    },
    featuredImageContainer: {
      height: 240,
      backgroundColor: theme.primary,
      position: "relative",
    },
    featuredImage: {
      width: "100%",
      height: "100%",
    },
    featuredOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: "rgba(0,0,0,0.3)",
      justifyContent: "space-between",
      padding: 20,
    },
    featuredBadge: {
      backgroundColor: theme.primary,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      alignSelf: "flex-start",
    },
    featuredBadgeText: {
      fontFamily: "Cabal",
      color: theme.white,
      fontSize: 12,
      fontWeight: "600",
    },
    featuredContent: {
      justifyContent: "flex-end",
    },
    featuredTitle: {
      fontSize: 24,
      fontWeight: "800",
      color: theme.white,
      marginBottom: 12,
      textShadowColor: "rgba(0,0,0,0.3)",
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 4,
    },
    featuredMeta: {
      flexDirection: "row",
      alignItems: "center",
      gap: 15,
    },
    metaItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    metaText: {
      fontSize: 14,
      color: theme.white,
      fontWeight: "600",
    },
    recipesSection: {
      marginTop: 100,
    },
    sectionHeader: {
      marginBottom: 16,
    },
    sectionTitle: {
      fontFamily: "Cabal",
      fontSize: 30,
      fontWeight: "600",
      color: theme.text,
      letterSpacing: 0.5,
      textAlign: "center",
    },
    recipesGrid: {
      gap: 16,
    },
    row: {
      justifyContent: "space-between",
      gap: 16,
    },
    emptyState: {
      alignItems: "center",
      paddingVertical: 64,
      paddingHorizontal: 32,
    },
    emptyTitle: {
      fontFamily: "Cabal",
      fontSize: 20,
      fontWeight: "700",
      color: theme.text,
      marginTop: 16,
      marginBottom: 8,
    },
    emptyDescription: {
      fontSize: 14,
      color: theme.textLight,
      textAlign: "center",
    },
    categoryFilterContainer: {
      marginVertical: 16,
    },
    categoryFilterScrollContent: {
      paddingHorizontal: 16,
      gap: 12,
    },
    categoryButton: {
      height: 500,
      flexDirection: "column",
      alignItems: "center",
      marginInline: 40,
      paddingTop: 15,
      justifyContent: "center",
      backgroundColor: theme.card,
      paddingVertical: 12,
      paddingHorizontal: 30,
      borderRadius: 30,
      borderWidth: 0.5,
      borderColor: theme.textLight,
      minWidth: 80,
      shadowColor: theme.shadow,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },
    selectedCategory: {
      backgroundColor: theme.primary,
      borderColor: theme.primary,
      shadowOpacity: 0.15,
    },
    categoryImage: {
      width: 180,
      height: 180,
      borderRadius: 75,
      marginBottom: 4,
      backgroundColor: theme.border,
    },
    selectedCategoryImage: {
      borderWidth: 1.5,
      borderColor: theme.primary,
    },
    categoryText: {
      fontFamily: "Cabal",
      fontSize: 30,
      fontWeight: "250",
      color: theme.text,
      textAlign: "center",
    },
    selectedCategoryText: {
      color: theme.white,
    },
  });

export const createRecipeCardStyles = (theme) =>
  StyleSheet.create({
    container: {
      width: cardWidth,
      backgroundColor: theme.card,
      borderRadius: 16,
      marginBottom: 16,
      shadowColor: theme.shadow,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 8,
      overflow: "hidden",
    },
    imageContainer: {
      position: "relative",
      height: 140,
    },
    image: {
      width: "100%",
      height: "100%",
      backgroundColor: theme.border,
    },
    content: {
      padding: 12,
    },
    title: {
      fontSize: 15,
      fontWeight: "700",
      color: theme.text,
      marginBottom: 4,
      lineHeight: 20,
    },
    description: {
      fontSize: 12,
      color: theme.textLight,
      marginBottom: 8,
      lineHeight: 16,
    },
    footer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    timeContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    timeText: {
      fontSize: 11,
      color: theme.textLight,
      marginLeft: 4,
      fontWeight: "500",
    },
    servingsContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    servingsText: {
      fontSize: 11,
      color: theme.textLight,
      marginLeft: 4,
      fontWeight: "500",
    },
  });
