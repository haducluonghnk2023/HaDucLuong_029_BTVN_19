import { useQuery } from "@tanstack/react-query";
import { getAllArticle } from "../apis/articles.apis"; 

export const useArticles = () => {
  return useQuery({
    queryKey: ["articles"],
    queryFn: getAllArticle,
  });
};


