import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";
import React from "react";
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getMeArticle } from "../../../apis/articles.apis";
import { useSaveArticle } from "../../../hooks/useSaveArticle";

export default function SavedPostsScreen() {
  const { data: savedPosts = [], isLoading } = useQuery({
    queryKey: ["saved-articles"],
    queryFn: getMeArticle,
  });

  const { mutate: toggleSave } = useSaveArticle();

  const handleToggleSave = (id: string) => {
    toggleSave(id);
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Đang tải bài viết...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: "/posts/[id]",
              params: { id: item.id },
            })
          }
        >
          <Text style={styles.cardTitle}>
            {item.title}
          </Text>
        </TouchableOpacity>
        <Text style={styles.cardAuthor}>bởi {item.author}</Text>
      </View>

      <TouchableOpacity
        style={styles.bookmarkButton}
        onPress={() => handleToggleSave(item.id)}
      >
        <Ionicons name="bookmark" size={24} color="#3b82f6" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={savedPosts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 10 }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Bạn chưa lưu bài viết nào.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  card: {
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 10,
    padding: 10,
    margin: 10,
    alignItems: "center",
  },
  cardImage: { width: 70, height: 70, borderRadius: 8 },
  cardContent: { flex: 1, marginLeft: 15 },
  cardTitle: { fontSize: 16, fontWeight: "bold" },
  cardAuthor: { fontSize: 14, color: "gray", marginTop: 4 },
  bookmarkButton: { padding: 10 },
  emptyText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "gray",
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 10, fontSize: 16, color: "#666" },
});
