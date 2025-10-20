import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getArticlesById } from "../../../apis/articles.apis";
import { ErrorBoundary } from "../../../components/ErrorBoundary";
import { useUpdateArticle } from "../../../hooks/useArticleMutations";

export default function EditPostScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: article, isLoading } = useQuery({
    queryKey: ["article", id],
    queryFn: () => getArticlesById(id!),
    enabled: !!id,
  });

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const updateMutation = useUpdateArticle();

  // Update form data when article data is loaded
  useEffect(() => {
    if (article) {
      setTitle(article.title || "");
      setContent(article.content || "");
      console.log("Article data loaded:", article);
      console.log("Setting title:", article.title);
      console.log("Setting content:", article.content);
    }
  }, [article]);

  // Debug logs (only in development)
  if (__DEV__) {
    console.log("EditPostScreen rendered with:", {
      id,
      article: article ? "loaded" : "loading",
      title,
      content,
      isLoading
    });
  }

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

  const handleUpdate = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ tiêu đề và nội dung");
      return;
    }

    if (!article) {
      Alert.alert("Lỗi", "Không tìm thấy bài viết để chỉnh sửa");
      return;
    }

    try {
      updateMutation.mutate(
        { id: id!, data: { title, content } },
        {
          onSuccess: () => {
            Alert.alert("Thành công", "Cập nhật bài viết thành công!");
            router.back();
          },
          onError: (error: any) => {
            console.error("Update article error:", error);
            Alert.alert(
              "Lỗi", 
              error?.response?.data?.message || "Không thể cập nhật bài viết"
            );
          },
        }
      );
    } catch (error) {
      console.error("Unexpected error:", error);
      Alert.alert("Lỗi", "Đã xảy ra lỗi không mong muốn. Vui lòng thử lại.");
    }
  };

  return (
    <ErrorBoundary>
      <SafeAreaView style={styles.container}>
        <Stack.Screen
          options={{
            headerLeft: () => (
              <TouchableOpacity onPress={() => router.back()}>
                <Ionicons name="close" size={28} />
              </TouchableOpacity>
            ),
            headerRight: () => (
              <TouchableOpacity
                style={styles.publishButton}
                onPress={handleUpdate}
              >
                <Text style={styles.publishButtonText}>Cập nhật</Text>
              </TouchableOpacity>
            ),
            title: "Chỉnh sửa bài viết",
          }}
        />
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <TouchableOpacity style={styles.imagePicker}>
            {article?.image ? (
              <Image source={{ uri: article.image }} style={styles.coverImage} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Ionicons name="camera-outline" size={40} color="#ccc" />
                <Text style={styles.imagePickerText}>Ảnh bìa hiện tại</Text>
              </View>
            )}
          </TouchableOpacity>

          <TextInput
            style={styles.titleInput}
            placeholder="Tiêu đề bài viết..."
            placeholderTextColor="#aaa"
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={styles.contentInput}
            placeholder="Nội dung của bạn..."
            placeholderTextColor="#aaa"
            value={content}
            onChangeText={setContent}
            multiline
          />
        </ScrollView>
      </SafeAreaView>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  scrollContainer: { padding: 20 },
  publishButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  publishButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  imagePicker: {
    backgroundColor: "#f5f5f5",
    height: 200,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    overflow: "hidden",
  },
  coverImage: {
    width: "100%",
    height: "100%",
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  titleInput: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
    borderBottomWidth: 1,
    borderColor: "#f0f0f0",
    paddingBottom: 10,
  },
  contentInput: {
    fontSize: 18,
    lineHeight: 28,
    textAlignVertical: "top",
    minHeight: 300,
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 10, fontSize: 16, color: "#666" },
});
