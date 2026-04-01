import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const AuthContext = createContext(null);

// Generate unique device ID
const generateDeviceId = () => {
  let deviceId = localStorage.getItem("deviceId");
  if (!deviceId) {
    deviceId = `device_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
    localStorage.setItem("deviceId", deviceId);
  }
  return deviceId;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [refreshToken, setRefreshToken] = useState(null);
  const [deviceId, setDeviceId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);

  const navigate = useNavigate();

  // Initialize auth state on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedUser = localStorage.getItem("user");
        const storedAccess = localStorage.getItem("accessToken");
        const storedRefresh = localStorage.getItem("refreshToken");
        const storedDevice = generateDeviceId();

        if (storedUser && storedAccess) {
          try {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            setAccessToken(storedAccess);
            setRefreshToken(storedRefresh);
            setDeviceId(storedDevice);
            
            // Verify token is still valid
            try {
              await api.get("/auth/me");
            } catch (error) {
              if (storedRefresh) {
                try {
                  const { data } = await api.post("/auth/refresh", {
                    refreshToken: storedRefresh,
                    deviceId: storedDevice,
                  });
                  setAccessToken(data.data.accessToken);
                  setRefreshToken(data.data.refreshToken);
                  localStorage.setItem("accessToken", data.data.accessToken);
                  localStorage.setItem("refreshToken", data.data.refreshToken);
                } catch (refreshError) {
                  localStorage.removeItem("user");
                  localStorage.removeItem("accessToken");
                  localStorage.removeItem("refreshToken");
                  setUser(null);
                  setAccessToken(null);
                  setRefreshToken(null);
                }
              }
            }
          } catch (parseError) {
            console.error("Failed to parse stored user:", parseError);
            localStorage.removeItem("user");
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
          }
        } else {
          localStorage.removeItem("user");
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
        }
      } catch (error) {
        console.error("Auth init error:", error);
        localStorage.removeItem("user");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  // Login
  const login = useCallback(async (email, password) => {
    setAuthLoading(true);
    try {
      const currentDeviceId = deviceId || generateDeviceId();
      
      const { data } = await api.post("/auth/login", {
        email,
        password,
        deviceId: currentDeviceId,
      });

      const { user: userData, accessToken: token, refreshToken: refresh } = data.data;

      setUser(userData);
      setAccessToken(token);
      setRefreshToken(refresh);
      setDeviceId(currentDeviceId);

      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("accessToken", token);
      localStorage.setItem("refreshToken", refresh);
      localStorage.setItem("deviceId", currentDeviceId);

      toast.success("Login successful!");
      navigate("/dashboard");

      return data;
    } catch (error) {
      const message = error.response?.data?.message || "Login failed";
      toast.error(message);
      throw error;
    } finally {
      setAuthLoading(false);
    }
  }, [deviceId, navigate]);

  // Register
  const register = useCallback(async (name, email, password, phone) => {
    setAuthLoading(true);
    try {
      const { data } = await api.post("/auth/register", {
        name,
        email,
        password,
        phone,
      });

      const { user: userData, accessToken: token, refreshToken: refresh } = data.data;

      setUser(userData);
      setAccessToken(token);
      setRefreshToken(refresh);

      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("accessToken", token);
      localStorage.setItem("refreshToken", refresh);

      toast.success("Registration successful!");
      navigate("/dashboard");

      return data;
    } catch (error) {
      const message = error.response?.data?.message || "Registration failed";
      toast.error(message);
      throw error;
    } finally {
      setAuthLoading(false);
    }
  }, [navigate]);

  // Google Login
  const loginWithGoogle = useCallback(async (idToken) => {
    setAuthLoading(true);
    try {
      const currentDeviceId = deviceId || generateDeviceId();
      
      const { data } = await api.post("/auth/google", {
        token: idToken,
        deviceId: currentDeviceId,
      });

      const { user: userData, accessToken: token, refreshToken: refresh } = data.data;

      setUser(userData);
      setAccessToken(token);
      setRefreshToken(refresh);
      setDeviceId(currentDeviceId);

      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("accessToken", token);
      localStorage.setItem("refreshToken", refresh);
      localStorage.setItem("deviceId", currentDeviceId);

      toast.success("Google login successful!");
      navigate("/dashboard");

      return data;
    } catch (error) {
      const message = error.response?.data?.message || "Google login failed";
      toast.error(message);
      throw error;
    } finally {
      setAuthLoading(false);
    }
  }, [deviceId, navigate]);

  // Refresh Token
  const refreshTokens = useCallback(async () => {
    try {
      const refresh = refreshToken || localStorage.getItem("refreshToken");
      const currentDeviceId = deviceId || localStorage.getItem("deviceId");

      if (!refresh) {
        throw new Error("No refresh token available");
      }

      const { data } = await api.post("/auth/refresh", {
        refreshToken: refresh,
        deviceId: currentDeviceId,
      });

      const { accessToken: newAccess, refreshToken: newRefresh } = data.data;

      setAccessToken(newAccess);
      setRefreshToken(newRefresh);

      localStorage.setItem("accessToken", newAccess);
      localStorage.setItem("refreshToken", newRefresh);

      return { accessToken: newAccess, refreshToken: newRefresh };
    } catch (error) {
      toast.error("Session expired. Please login again.");
      logout();
      throw error;
    }
  }, [refreshToken, deviceId]);

  // ✅ Logout - FIXED VERSION
  const logout = useCallback(async (logoutAll = false) => {
    setAuthLoading(true);
    
    // ✅ Get tokens from localStorage (more reliable than state)
    const storedRefresh = localStorage.getItem("refreshToken");
    const storedDevice = localStorage.getItem("deviceId");

    try {
      // ✅ Try to call logout API (but don't fail if it errors)
      if (storedRefresh) {
        await api.post("/auth/logout", {
          refreshToken: storedRefresh,
          deviceId: storedDevice,
          logoutAll,
        }, {
          timeout: 5000, // ✅ Add timeout to prevent hanging
        });
      }
    } catch (error) {
      // ✅ Continue with logout even if API call fails
      console.warn("Logout API call failed, but continuing with local logout:", error);
    } finally {
      // ✅ ALWAYS clear local state and storage (even if API fails)
      setUser(null);
      setAccessToken(null);
      setRefreshToken(null);
      setDeviceId(null);

      localStorage.removeItem("user");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("deviceId");

      toast.success("Logged out successfully");
      setAuthLoading(false);
      
      // ✅ Force navigation to login page
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // Update user profile
  const updateProfile = useCallback(async (profileData) => {
    try {
      const { data } = await api.put("/auth/profile", profileData);

      const updatedUser = { ...user, ...data.data };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      toast.success("Profile updated successfully");
      return data;
    } catch (error) {
      const message = error.response?.data?.message || "Update failed";
      toast.error(message);
      throw error;
    }
  }, [user]);

  // Change password
  const changePassword = useCallback(async (currentPassword, newPassword) => {
    try {
      await api.put("/auth/change-password", {
        currentPassword,
        newPassword,
      });

      toast.success("Password changed. Please login again.");
      logout();
    } catch (error) {
      const message = error.response?.data?.message || "Password change failed";
      toast.error(message);
      throw error;
    }
  }, [logout]);

  // ✅ Memoize the context value
  const value = useMemo(() => ({
    user,
    accessToken,
    refreshToken,
    deviceId,
    loading,
    authLoading,
    isAuthenticated: !!user && !!accessToken,
    login,
    register,
    loginWithGoogle,
    refreshTokens,
    logout,
    updateProfile,
    changePassword,
  }), [
    user,
    accessToken,
    refreshToken,
    deviceId,
    loading,
    authLoading,
    login,
    register,
    loginWithGoogle,
    refreshTokens,
    logout,
    updateProfile,
    changePassword,
  ]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};