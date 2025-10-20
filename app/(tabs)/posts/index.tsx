import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useArticles } from "../../../hooks/useArticles";

type Post = {
  id: string;
  title: string;
  author: string;
  authorAvatar: string;
  image: string;
  likes: number;
};

type PostCardProps = {
  item: Post;
};

const PostCard: React.FC<PostCardProps> = ({ item }) => {
  const router = useRouter();
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: `/posts/${item.id}` as `/posts/[id]`,
          params: { id: item.id },
        })
      }
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <Text style={styles.cardTitle}>{item.title}</Text>
      <View style={styles.cardFooter}>
        <View style={styles.authorInfo}>
          <Image
            source={{ uri: item.authorAvatar }}
            style={styles.authorAvatar}
          />
          <Text style={styles.authorName}>{item.author}</Text>
        </View>
        <View style={styles.likesInfo}>
          <Ionicons name="heart-outline" size={20} color="#e53e3e" />
          <Text style={styles.likesCount}>{item.likes}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function PostsScreen() {
  const { data, isLoading, isError } = useArticles();

  if (isLoading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );

  if (isError)
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <Ionicons name="alert-circle-outline" size={50} color="#ef4444" />
          <Text style={styles.errorText}>Không thể tải bài viết 😢</Text>
          <Text style={styles.errorSubtext}>Vui lòng kiểm tra kết nối mạng</Text>
        </View>
      </SafeAreaView>
    );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        renderItem={({ item }) => <PostCard item={item} />}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 10 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    backgroundColor: "white",
    borderRadius: 15,
    margin: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardImage: {
    width: "100%",
    height: 180,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  cardTitle: { fontSize: 18, fontWeight: "bold", padding: 15 },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingBottom: 15,
  },
  authorInfo: { flexDirection: "row", alignItems: "center" },
  authorAvatar: { width: 30, height: 30, borderRadius: 15 },
  authorName: { marginLeft: 8, fontWeight: "500" },
  likesInfo: { flexDirection: "row", alignItems: "center" },
  likesCount: { marginLeft: 5, fontWeight: "600" },
  errorText: { fontSize: 18, fontWeight: "600", color: "#ef4444", marginTop: 10 },
  errorSubtext: { fontSize: 14, color: "#666", marginTop: 5 },
});
