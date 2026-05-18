// AuthService - Handles authentication API calls

import { getApiBaseUrl } from "../config/api";

export class AuthService {
  constructor() {
    this.baseURL = getApiBaseUrl();
  }

  async login(email, password) {
    try {
      const response = await fetch(`${this.baseURL}/staff/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Login failed");
      }

      const data = await response.json();

      // Store auth token and user info in localStorage
      if (data.token) {
        localStorage.setItem("authToken", data.token);
        localStorage.setItem("userEmail", data.email);
        localStorage.setItem("userName", data.name);
        localStorage.setItem("userRole", data.role);
      }

      return data;
    } catch (error) {
      console.error("Error during login:", error);
      throw error;
    }
  }

  async register(name, email, password) {
    try {
      const response = await fetch(`${this.baseURL}/staff/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Registration failed");
      }

      const data = await response.json();

      // Store auth token and user info in localStorage
      if (data.token) {
        localStorage.setItem("authToken", data.token);
        localStorage.setItem("userEmail", data.email);
        localStorage.setItem("userName", data.name);
        localStorage.setItem("userRole", data.role);
      }

      return data;
    } catch (error) {
      console.error("Error during registration:", error);
      throw error;
    }
  }

  logout() {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    localStorage.removeItem("userRole");
  }

  isAuthenticated() {
    return !!localStorage.getItem("authToken");
  }

  getCurrentUser() {
    return {
      email: localStorage.getItem("userEmail"),
      name: localStorage.getItem("userName"),
      role: localStorage.getItem("userRole"),
      token: localStorage.getItem("authToken"),
    };
  }

  getAuthHeaders() {
    const token = localStorage.getItem("authToken");
    return token
      ? {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        }
      : {
          "Content-Type": "application/json",
        };
  }
}

export const authService = new AuthService();
