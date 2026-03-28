import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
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
    const initAuth = () => {
      try {
        // ✅ Safe parse with null check
        const storedUser = localStorage.getItem("user");
        const storedAccess = localStorage.getItem("accessToken");
        const storedRefresh = localStorage.getItem("refreshToken");
        const storedDevice = generateDeviceId();

        // ✅ Only parse if value exists
        if (storedUser && storedAccess) {
          setUser(JSON.parse(storedUser));
          setAccessToken(storedAccess);
          setRefreshToken(storedRefresh);
          setDeviceId(storedDevice);
        } else {
          // Clear invalid data
          localStorage.removeItem("user");
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
        }
      } catch (error) {
        console.error("Auth init error:", error);
        // Clear corrupted data
        localStorage.removeItem("user");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  // Login
  const login = useCallback(
    async (email, password) => {
      setAuthLoading(true);
      try {
        const { data } = await api.post("/auth/login", {
          email,
          password,
          deviceId,
        });

        const {
          user: userData,
          accessToken: token,
          refreshToken: refresh,
        } = data.data;

        setUser(userData);
        setAccessToken(token);
        setRefreshToken(refresh);

        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("accessToken", token);
        localStorage.setItem("refreshToken", refresh);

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
    },
    [deviceId, navigate],
  );

  // Register
  const register = useCallback(
    async (name, email, password, phone) => {
      setAuthLoading(true);
      try {
        const { data } = await api.post("/auth/register", {
          name,
          email,
          password,
          phone,
        });

        const {
          user: userData,
          accessToken: token,
          refreshToken: refresh,
        } = data.data;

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
    },
    [navigate],
  );

  // Google Login
  const loginWithGoogle = useCallback(
    async (idToken) => {
      setAuthLoading(true);
      try {
        const { data } = await api.post("/auth/google", {
          idToken,
          deviceId,
        });

        const {
          user: userData,
          accessToken: token,
          refreshToken: refresh,
        } = data.data;

        setUser(userData);
        setAccessToken(token);
        setRefreshToken(refresh);

        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("accessToken", token);
        localStorage.setItem("refreshToken", refresh);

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
    },
    [deviceId, navigate],
  );

  // Refresh Token
  const refreshTokens = useCallback(async () => {
    try {
      const refresh = refreshToken || localStorage.getItem("refreshToken");

      if (!refresh) {
        throw new Error("No refresh token available");
      }

      const { data } = await api.post("/auth/refresh", {
        refreshToken: refresh,
        deviceId,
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

  // Logout
  const logout = useCallback(
    async (logoutAll = false) => {
      try {
        await api.post("/auth/logout", {
          refreshToken,
          deviceId,
          logoutAll,
        });
      } catch (error) {
        // Continue with logout even if API call fails
      }

      setUser(null);
      setAccessToken(null);
      setRefreshToken(null);

      localStorage.removeItem("user");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");

      toast.success("Logged out successfully");
      navigate("/login");
    },
    [refreshToken, deviceId, navigate],
  );

  // Update user profile
  const updateProfile = useCallback(
    async (profileData) => {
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
    },
    [user],
  );

  // Change password
  const changePassword = useCallback(
    async (currentPassword, newPassword) => {
      try {
        await api.put("/auth/change-password", {
          currentPassword,
          newPassword,
        });

        toast.success("Password changed. Please login again.");
        logout();
      } catch (error) {
        const message =
          error.response?.data?.message || "Password change failed";
        toast.error(message);
        throw error;
      }
    },
    [logout],
  );

  const value = {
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
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
