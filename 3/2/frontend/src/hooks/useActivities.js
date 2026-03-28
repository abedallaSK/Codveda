import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";
import toast from "react-hot-toast";

export const useActivities = (filters = {}) => {
  const queryClient = useQueryClient();

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["activities", filters],
    queryFn: async () => {
      const params = new URLSearchParams();

      if (filters.type && filters.type !== "all") {
        params.append("type", filters.type);
      }
      if (filters.sortBy) {
        params.append("sortBy", filters.sortBy);
      }
      if (filters.search) {
        params.append("search", filters.search);
      }
      if (filters.limit) {
        params.append("limit", filters.limit);
      }
      if (filters.offset) {
        params.append("offset", filters.offset);
      }

      const { data } = await api.get(`/activities?${params.toString()}`);
      return data;
    },
    staleTime: 1000 * 30,
  });

  // Star activity
  const starActivity = useMutation({
    mutationFn: (id) => api.post(`/activities/${id}/star`),
    onMutate: async (id) => {
      await queryClient.cancelQueries(["activities"]);
      const previous = queryClient.getQueryData(["activities", filters]);

      queryClient.setQueryData(["activities", filters], (old) => ({
        ...old,
        data: {
          ...old?.data,
          activities: old?.data?.activities?.map((log) =>
            log.id === id
              ? {
                  ...log,
                  isStarred: !log.isStarred,
                  stars: log.isStarred ? log.stars - 1 : log.stars + 1,
                }
              : log,
          ),
        },
      }));

      return { previous };
    },
    onError: (err, id, context) => {
      queryClient.setQueryData(["activities", filters], context.previous);
      toast.error("Failed to update star");
    },
    onSettled: () => {
      queryClient.invalidateQueries(["activities"]);
    },
  });

  // Add comment
  const addComment = useMutation({
    mutationFn: ({ id, text }) =>
      api.post(`/activities/${id}/comments`, { text }),
    onSuccess: () => {
      queryClient.invalidateQueries(["activities"]);
      toast.success("Comment added");
    },
    onError: () => {
      toast.error("Failed to add comment");
    },
  });

  // Create activity
  const createActivity = useMutation({
    mutationFn: (activityData) => api.post("/activities", activityData),
    onSuccess: () => {
      queryClient.invalidateQueries(["activities"]);
      toast.success("Activity created");
    },
    onError: () => {
      toast.error("Failed to create activity");
    },
  });

  // Delete activity
  const deleteActivity = useMutation({
    mutationFn: (id) => api.delete(`/activities/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["activities"]);
      toast.success("Activity deleted");
    },
    onError: () => {
      toast.error("Failed to delete activity");
    },
  });

  return {
    activities: data?.data?.activities || [],
    pagination: data?.data?.pagination,
    isLoading,
    error,
    refetch,
    isFetching,
    starActivity,
    addComment,
    createActivity,
    deleteActivity,
  };
};
