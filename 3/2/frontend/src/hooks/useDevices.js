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
  } = useQuery({
    queryKey: ["devices"],
    queryFn: async () => {
      const { data } = await api.get("/devices");
      return data.data?.devices || [];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  // Trust device
  const trustDevice = useMutation({
    mutationFn: (deviceId) => api.put(`/devices/${deviceId}/trust`),
    onSuccess: () => {
      queryClient.invalidateQueries(["devices"]);
      toast.success("Device trusted successfully");
    },
    onError: () => {
      toast.error("Failed to trust device");
    },
  });

  // Revoke device
  const revokeDevice = useMutation({
    mutationFn: (deviceId) => api.delete(`/devices/${deviceId}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["devices"]);
      toast.success("Device revoked successfully");
    },
    onError: () => {
      toast.error("Failed to revoke device");
    },
  });

  // Revoke all other devices
  const revokeAllDevices = useMutation({
    mutationFn: () => api.delete("/devices/all"),
    onSuccess: () => {
      queryClient.invalidateQueries(["devices"]);
      toast.success("All other devices revoked");
    },
    onError: () => {
      toast.error("Failed to revoke devices");
    },
  });

  return {
    devices,
    isLoading,
    error,
    trustDevice,
    revokeDevice,
    revokeAllDevices,
  };
};
