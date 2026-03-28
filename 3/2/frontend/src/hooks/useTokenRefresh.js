import { useState, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { jwtDecode } from "jwt-decode";

export const useTokenRefresh = () => {
  const { refreshTokens, accessToken, refreshToken } = useAuth();
  const [refreshing, setRefreshing] = useState(false);

  // Decode token to get info
  const decodeToken = useCallback((token) => {
    try {
      return jwtDecode(token);
    } catch (error) {
      return null;
    }
  }, []);

  // Get token info
  const getTokenInfo = useCallback(() => {
    if (!accessToken) return null;

    const decoded = decodeToken(accessToken);
    if (!decoded) return null;

    return {
      userId: decoded.id,
      issuedAt: decoded.iat ? new Date(decoded.iat * 1000) : null,
      expiresAt: decoded.exp ? new Date(decoded.exp * 1000) : null,
      issuer: decoded.iss,
      audience: decoded.aud,
      tokenId: decoded.jti,
    };
  }, [accessToken, decodeToken]);

  // Check if token is expired
  const isTokenExpired = useCallback(() => {
    const info = getTokenInfo();
    if (!info) return true;

    return new Date() >= info.expiresAt;
  }, [getTokenInfo]);

  // Check if token is about to expire (within 5 minutes)
  const isTokenExpiringSoon = useCallback(() => {
    const info = getTokenInfo();
    if (!info) return true;

    const fiveMinutes = 5 * 60 * 1000;
    return new Date() >= new Date(info.expiresAt.getTime() - fiveMinutes);
  }, [getTokenInfo]);

  // Manual refresh
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await refreshTokens();
      toast.success("Tokens refreshed successfully");
    } catch (error) {
      // Error handled in refreshTokens
    } finally {
      setRefreshing(false);
    }
  }, [refreshTokens]);

  // Auto refresh if expiring soon
  const autoRefresh = useCallback(async () => {
    if (isTokenExpiringSoon() && !refreshing) {
      await handleRefresh();
    }
  }, [isTokenExpiringSoon, refreshing, handleRefresh]);

  return {
    accessToken,
    refreshToken,
    refreshing,
    decodeToken,
    getTokenInfo,
    isTokenExpired,
    isTokenExpiringSoon,
    handleRefresh,
    autoRefresh,
  };
};
