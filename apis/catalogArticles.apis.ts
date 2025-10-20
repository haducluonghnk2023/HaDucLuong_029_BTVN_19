import { axiosInstance } from "../utils/axios-instance";

export const getAllCategoriesArticle = async ()=>{
    const res = await axiosInstance.get("article-categories/all");
    return res.data.data;
}