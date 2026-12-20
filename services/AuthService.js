import api from "./httpaxios";

const AuthService = {
  async login(data) {
    // httpaxios interceptor already returns response.data
    return await api.post("/login", data);
  },

  async register(data) {
    return await api.post("/register", data);
  },

  getCurrentUser() {
    if (typeof window !== "undefined") {
      const userStr = localStorage.getItem("user");
      try {
        return userStr ? JSON.parse(userStr) : null;
      } catch (e) {
        return null;
      }
    }
    return null;
  },

  logout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.dispatchEvent(new Event("storage"));
      window.location.href = "/auth/login";
    }
  },
};

export default AuthService;
