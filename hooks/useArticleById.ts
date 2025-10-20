import { useQuery } from "@tanstack/react-query";
import { getArticlesById } from "../apis/articles.apis";

export const useArticleById = (id: string) => {
  return useQuery({
    queryKey: ["article", id],
    queryFn: () => getArticlesById(id),
    enabled: !!id,
  });
};
