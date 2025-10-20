import { axiosInstance } from "../utils/axios-instance";

export const getAllArticle = async ()=>{
    const res = await axiosInstance.get("articles/all");
    return res.data.data;
}

export const getMeArticle = async ()=>{
    const res = await axiosInstance.get("articles/me/all");
    return res.data.data;
}

export const saveArticles = async (id:string)=>{
    const res = await axiosInstance.post(`articles/${id}/save`);
    return res.data.data;
}

export const getArticlesById = async (id:string)=>{
    const res = await  axiosInstance.get(`articles/${id}`);
    return res.data.data;
}

export const createArticle = async (data: {
  title: string;
  content: string;
  image?: string;
  status?: string;
}) => {
  try {
    // Thêm các field bắt buộc
    const articleData = {
      title: data.title,
      content: data.content,
      image: data.image || "https://via.placeholder.com/400x300",
      status: data.status || "published",
      categoryId: 1 // Default category
    };
    const res = await axiosInstance.post("articles", articleData);
    return res.data.data;
  } catch (error: any) {
    console.error("Create article API error:", error);
    console.error("Error response:", error.response?.data);
    throw error;
  }
};

export const updateArticle = async (id: string, data: any) => {
  try {
    console.log("Updating article:", { id, data });
    
    const res = await axiosInstance.put(`articles/${id}`, data);
    console.log("Update article response:", res.data);
    return res.data.data;
  } catch (error: any) {
    console.error("Update article API error:", error);
    console.error("Error response:", error.response?.data);
    throw error;
  }
};

export const deleteArticle = async (id: string) => {
  const res = await axiosInstance.delete(`articles/${id}`);
  return res.data;
};

// Comments API - Updated according to the image
export const getCommentsByArticleId = async (articleId: string) => {
  const res = await axiosInstance.get(`comments/article/${articleId}`);
  return res.data.data;
};

export const createComment = async (content: string, articleId?: string) => {
  const res = await axiosInstance.post(`comments`, { 
    content,
    articleId: articleId || 1 // Default article ID if not provided
  });
  return res.data.data;
};

export const updateComment = async (id: string, content: string) => {
  const res = await axiosInstance.put(`comments/${id}`, { content });
  return res.data.data;
};

export const deleteComment = async (id: string) => {
  const res = await axiosInstance.delete(`comments/${id}`);
  return res.data.data;
};