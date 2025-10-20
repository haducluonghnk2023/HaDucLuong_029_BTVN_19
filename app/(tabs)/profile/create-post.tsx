import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import React, { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ErrorBoundary } from "../../../components/ErrorBoundary";
import { useCreateArticle } from "../../../hooks/useArticleMutations";

export default function CreatePostScreen() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");

  const createMutation = useCreateArticle();

  console.log("CreatePostScreen rendered");
  console.log("Create mutation state:", {
    isPending: createMutation.isPending,
    isError: createMutation.isError,
    error: createMutation.error
  });

  const handleCreate = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ tiêu đề và nội dung.");
      return;
    }

    try {
      createMutation.mutate(
        { title, content, image },
        {
          onSuccess: () => {
            Alert.alert("Thành công", "Bài viết của bạn đã được đăng!");
            router.back();
          },
          onError: (error: any) => {
            console.error("Create article error:", error);
            console.error("Error response:", error?.response?.data);
            
            let errorMessage = "Không thể đăng bài. Vui lòng thử lại.";
            
            if (error?.response?.data?.message) {
              errorMessage = error.response.data.message;
            } else if (error?.response?.status === 500) {
              errorMessage = "Lỗi server. Vui lòng thử lại sau.";
            } else if (error?.response?.status === 401) {
              errorMessage = "Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại.";
            } else if (error?.code === 'NETWORK_ERROR') {
              errorMessage = "Lỗi kết nối mạng. Vui lòng kiểm tra internet.";
            }
            
            Alert.alert("Lỗi", errorMessage);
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
                onPress={handleCreate}
                disabled={createMutation.isPending} // disable khi đang gửi
              >
                {createMutation.isPending ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.publishButtonText}>Đăng bài</Text>
                )}
              </TouchableOpacity>
            ),
            title: "Tạo bài viết mới",
          }}
        />
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <TouchableOpacity style={styles.imagePicker}>
            <Ionicons name="camera-outline" size={40} color="#ccc" />
            <Text style={styles.imagePickerText}>Thêm ảnh bìa</Text>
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
    borderWidth: 2,
    borderColor: "#eee",
    borderStyle: "dashed",
  },
  imagePickerText: {
    marginTop: 10,
    color: "#aaa",
    fontSize: 16,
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
});
