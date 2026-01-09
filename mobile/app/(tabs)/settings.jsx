import { useState, useMemo } from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Alert, Image } from "react-native";
import { useUser, useClerk } from "@clerk/clerk-expo";
import { THEMES } from "../../constants/colors";
import { useTheme } from "../../context/ThemeContext";

const themeKeys = Object.keys(THEMES);

const SettingsScreen = () => {
  const clerk = useClerk();
  const { user } = useUser();
  const { theme, setTheme } = useTheme();
  const [current, setCurrent] = useState(null);

  const handleSignOut = () => {
    const name = user?.firstName || user?.fullName || "Unknown user";
    const email = user?.primaryEmailAddress?.emailAddress || user?.emailAddresses?.[0]?.emailAddress || "No email";
    const message = `You are signed in as:\n\nName: ${name}\nEmail: ${email}\n\nDo you want to logout?`;

    Alert.alert("Confirm logout", message, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
            onPress: async () => {
          try {
            await clerk.signOut();
          } catch (e) {
            console.warn("Sign out failed", e);
          }
        },
      },
    ]);
  };

  const handleSelectTheme = async (key) => {
    try {
      await setTheme(key);
      setCurrent(key);
    } catch (e) {
      console.warn("Failed to set theme", e);
    }
  };

  const settingsData = useMemo(
    () => [
      { type: "header", key: "header" },
      { type: "userBlock", key: "userBlock" },
      { type: "themeTitle", key: "themeTitle" },
      ...themeKeys.map((key) => ({ type: "themeButton", key })),
      { type: "logoutButton", key: "logout" },
    ],
    [themeKeys]
  );

  const renderSettingsItem = ({ item }) => {
    if (item.type === "header") {
      return <Text style={[styles.header, { color: theme.text }]}>Settings</Text>;
    }

    if (item.type === "userBlock") {
      return (
        <View style={[styles.userBlock, { borderColor: theme.border }]}>
          {user?.profileImageUrl ? (
            <Image source={{ uri: user.profileImageUrl }} style={styles.avatar} />
          ) : null}
          <View style={{ marginLeft: 12 }}>
            <Text style={{ color: theme.text, fontWeight: "700" }}>{user?.firstName || user?.fullName || "User"}</Text>
            <Text style={{ color: theme.textLight, marginTop: 4 }}>{user?.primaryEmailAddress?.emailAddress || user?.emailAddresses?.[0]?.emailAddress || "No email"}</Text>
          </View>
        </View>
      );
    }

    if (item.type === "themeTitle") {
      return (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Theme</Text>
        </View>
      );
    }

    if (item.type === "themeButton") {
      const t = THEMES[item.key];
      return (
        <TouchableOpacity
          onPress={() => handleSelectTheme(item.key)}
          style={[
            styles.themeButton,
            { borderColor: t.border, backgroundColor: t.card },
          ]}
        >
          <Text style={{ color: t.text }}>{item.key}</Text>
        </TouchableOpacity>
      );
    }

    if (item.type === "logoutButton") {
      return (
        <View style={styles.section}>
          <TouchableOpacity onPress={handleSignOut} style={[styles.signOutButton, { backgroundColor: theme.primary }]}>
            <Text style={{ color: theme.white, fontWeight: "700" }}>Log out</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return null;
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={settingsData}
        renderItem={renderSettingsItem}
        keyExtractor={(item) => item.key}
        contentContainerStyle={{ paddingBottom: 40 }}
        scrollEnabled={true}
      />
    </View>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  userBlock: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  themeButton: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 8,
  },
  signOutButton: {
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
});
