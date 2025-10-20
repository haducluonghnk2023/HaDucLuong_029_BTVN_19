import { useMutation, useQueryClient } from "@tanstack/react-query";
import { saveArticles } from "../apis/articles.apis";

export const useSaveArticle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => saveArticles(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["articles"] });
      queryClient.invalidateQueries({ queryKey: ["saved-articles"] });
    },
  });
};
