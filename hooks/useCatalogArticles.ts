import { useQuery } from "@tanstack/react-query";
import { getAllCategoriesArticle } from "../apis/catalogArticles.apis";

export const useCategoriesArticles = () => {
  return useQuery({
    queryKey: ["categories-articles"],
    queryFn: getAllCategoriesArticle,
  });
};
