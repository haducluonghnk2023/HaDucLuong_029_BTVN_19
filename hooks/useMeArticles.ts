import { useQuery } from "@tanstack/react-query";
import {  getMeArticle } from "../apis/articles.apis"; 

export const useMeArticles = () => {
  return useQuery({
    queryKey: ["me-articles"],
    queryFn: getMeArticle,
  });
};

