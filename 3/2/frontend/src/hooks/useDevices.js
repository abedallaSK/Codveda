// hooks/useDevices.js

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";
import toast from "react-hot-toast";

export const useDevices = () => {
  const queryClient = useQueryClient();

  // Get all devices
  const {
    data: devices,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["devices"],
    queryFn: async () => {
      const { data } = await api.get("/devices");
      return data.data?.devices || [];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  });

  // Trust device
  const trustDevice = useMutation({
    mutationFn: (deviceId) => api.put(`/devices/${deviceId}/trust`),
    onSuccess: () => {
      queryClient.invalidateQueries(["devices"]);
      toast.success("Device trusted successfully");
    },
    onError: (error) => {
      const message = error.response?.data?.message || "Failed to trust device";
      toast.error(message);
    },
  });

  // Revoke device (Logout - invalidate tokens)
  const revokeDevice = useMutation({
    mutationFn: (deviceId) => api.delete(`/devices/${deviceId}/revoke`),
    onSuccess: () => {
      queryClient.invalidateQueries(["devices"]);
      toast.success("Device logged out successfully");
    },
    onError: (error) => {
      const message = error.response?.data?.message || "Failed to logout device";
      toast.error(message);
    },
  });

  // Remove device completely (Delete from database)
  const removeDevice = useMutation({
    mutationFn: (deviceId) => api.delete(`/devices/${deviceId}/remove`),
    onSuccess: () => {
      queryClient.invalidateQueries(["devices"]);
      toast.success("Device removed successfully");
    },
    onError: (error) => {
      const message = error.response?.data?.message || "Failed to remove device";
      toast.error(message);
    },
  });

  // Revoke all other devices
  const revokeAllDevices = useMutation({
    mutationFn: () => api.delete("/devices/all-other"),
    onSuccess: () => {
      queryClient.invalidateQueries(["devices"]);
      toast.success("All other devices logged out");
    },
    onError: (error) => {
      const message = error.response?.data?.message || "Failed to logout devices";
      toast.error(message);
    },
  });

  return {
    devices,
    isLoading,
    error,
    refetch,
    trustDevice,
    revokeDevice,
    removeDevice,
    revokeAllDevices,
  };
};