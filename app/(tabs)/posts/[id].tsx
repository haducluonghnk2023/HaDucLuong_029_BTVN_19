import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useArticleById } from "../../../hooks/useArticleById";
import { useComments, useCreateComment } from "../../../hooks/useComments";
import { useSaveArticle } from "../../../hooks/useSaveArticle";

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isLoading, isError } = useArticleById(id!);
  const { mutate: toggleSave } = useSaveArticle();
  const { data: comments, isLoading: commentsLoading } = useComments(id!);
  const { mutate: createComment, isPending: isCreatingComment } = useCreateComment();
  const [commentText, setCommentText] = useState("");

  if (isLoading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );

  if (isError || !data)
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <Ionicons name="alert-circle-outline" size={50} color="#ef4444" />
          <Text style={styles.errorText}>Không thể tải bài viết 😢</Text>
          <Text style={styles.errorSubtext}>Bài viết có thể đã bị xóa hoặc không tồn tại</Text>
        </View>
      </SafeAreaView>
    );

  const handleToggleSave = () => {
    toggleSave(data.id); // gọi API lưu / bỏ lưu
  };

  const handleSubmitComment = () => {
    if (!commentText.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập nội dung bình luận");
      return;
    }
    
    createComment(
      { content: commentText, articleId: id! },
      {
        onSuccess: () => {
          setCommentText("");
          Alert.alert("Thành công", "Bình luận đã được thêm!");
        },
        onError: (error: any) => {
          console.error("Error creating comment:", error);
          Alert.alert("Lỗi", error?.response?.data?.message || "Không thể thêm bình luận");
        },
      }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Image source={{ uri: data.image }} style={styles.detailImage} />
        <View style={styles.contentContainer}>
          <Text style={styles.detailTitle}>{data.title}</Text>

          <View style={styles.authorSection}>
            <Image
              source={{ uri: data.authorAvatar }}
              style={styles.authorAvatar}
            />
            <Text style={styles.authorName}>{data.author}</Text>
          </View>

          <View style={styles.likesAndSave}>
            <View style={styles.likesContainer}>
              <Ionicons name="heart" size={22} color="#e53e3e" />
              <Text style={styles.likesCount}>{data.likes}</Text>
            </View>

            <TouchableOpacity onPress={handleToggleSave}>
              <Ionicons
                name={data.isSaved ? "bookmark" : "bookmark-outline"}
                size={26}
                color="#3b82f6"
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.detailContent}>{data.content}</Text>

          {/* Comments Section */}
          <View style={styles.commentsSection}>
            <Text style={styles.commentsTitle}>Bình luận ({comments?.length || 0})</Text>
            
            {/* Comment Input */}
            <View style={styles.commentInputContainer}>
              <TextInput
                style={styles.commentInput}
                placeholder="Viết bình luận..."
                placeholderTextColor="#999"
                value={commentText}
                onChangeText={setCommentText}
                multiline
              />
              <TouchableOpacity
                style={[styles.submitButton, isCreatingComment && styles.submitButtonDisabled]}
                onPress={handleSubmitComment}
                disabled={isCreatingComment}
              >
                {isCreatingComment ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Ionicons name="send" size={20} color="#fff" />
                )}
              </TouchableOpacity>
            </View>

            {/* Comments List */}
            {commentsLoading ? (
              <ActivityIndicator size="small" color="#007AFF" style={styles.commentsLoading} />
            ) : comments && comments.length > 0 ? (
              comments.map((comment: any) => (
                <View key={comment.id} style={styles.commentItem}>
                  <Image
                    source={{ uri: comment.user?.avatar || "https://via.placeholder.com/40" }}
                    style={styles.commentAvatar}
                  />
                  <View style={styles.commentContent}>
                    <Text style={styles.commentAuthor}>{comment.user?.name || "Người dùng"}</Text>
                    <Text style={styles.commentText}>{comment.content}</Text>
                    <Text style={styles.commentDate}>
                      {new Date(comment.createdAt).toLocaleDateString("vi-VN")}
                    </Text>
                  </View>
                </View>
              ))
            ) : (
              <Text style={styles.noComments}>Chưa có bình luận nào</Text>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  detailImage: { width: "100%", height: 250 },
  contentContainer: { padding: 20 },
  detailTitle: { fontSize: 22, fontWeight: "bold" },
  authorSection: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
  },
  authorAvatar: { width: 40, height: 40, borderRadius: 20 },
  authorName: { marginLeft: 10, fontSize: 16, fontWeight: "600" },
  likesAndSave: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  likesContainer: { flexDirection: "row", alignItems: "center" },
  likesCount: {
    marginLeft: 6,
    fontSize: 16,
    fontWeight: "600",
    color: "#e53e3e",
  },
  detailContent: { fontSize: 16, lineHeight: 24, color: "#333" },
  commentsSection: { marginTop: 30, paddingTop: 20, borderTopWidth: 1, borderTopColor: "#f0f0f0" },
  commentsTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 15 },
  commentInputContainer: { 
    flexDirection: "row", 
    alignItems: "flex-end", 
    marginBottom: 20,
    backgroundColor: "#f8f9fa",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  commentInput: { 
    flex: 1, 
    fontSize: 16, 
    maxHeight: 100,
    paddingVertical: 8,
  },
  submitButton: { 
    backgroundColor: "#007AFF", 
    borderRadius: 20, 
    padding: 10, 
    marginLeft: 10,
  },
  submitButtonDisabled: { backgroundColor: "#ccc" },
  commentsLoading: { marginVertical: 20 },
  commentItem: { 
    flexDirection: "row", 
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  commentAvatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  commentContent: { flex: 1 },
  commentAuthor: { fontSize: 14, fontWeight: "600", marginBottom: 4 },
  commentText: { fontSize: 15, lineHeight: 20, marginBottom: 6 },
  commentDate: { fontSize: 12, color: "#999" },
  noComments: { 
    textAlign: "center", 
    color: "#999", 
    fontStyle: "italic",
    marginVertical: 20,
  },
  errorText: { fontSize: 18, fontWeight: "600", color: "#ef4444", marginTop: 10 },
  errorSubtext: { fontSize: 14, color: "#666", marginTop: 5 },
});
