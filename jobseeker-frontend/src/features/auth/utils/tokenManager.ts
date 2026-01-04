export class TokenManager {
  private static readonly ACCESS_TOKEN_KEY = 'access_token';
  private static readonly REFRESH_TOKEN_KEY = 'refresh_token';
  private static readonly USER_ROLE_KEY = 'user_role';

  static setTokens(accessToken: string, refreshToken: string): void {
    if (import.meta.env.DEV) {
      localStorage.setItem(this.ACCESS_TOKEN_KEY, accessToken);
      localStorage.setItem(this.REFRESH_TOKEN_KEY, refreshToken);
    }
    // In production, backend sets HttpOnly cookies
  }

  static getAccessToken(): string | null {
    if (import.meta.env.DEV) {
      return localStorage.getItem(this.ACCESS_TOKEN_KEY);
    }
    // In production, token is sent automatically via cookie
    return null;
  }

  static getRefreshToken(): string | null {
    if (import.meta.env.DEV) {
      return localStorage.getItem(this.REFRESH_TOKEN_KEY);
    }
    return null;
  }

  static clearTokens(): void {
    if (import.meta.env.DEV) {
      localStorage.removeItem(this.ACCESS_TOKEN_KEY);
      localStorage.removeItem(this.REFRESH_TOKEN_KEY);
      localStorage.removeItem(this.USER_ROLE_KEY);
    }
    // In production, call logout endpoint to clear cookies
  }

  static setUserRole(role: string): void {
    localStorage.setItem(this.USER_ROLE_KEY, role);
  }

  static getUserRole(): string | null {
    return localStorage.getItem(this.USER_ROLE_KEY);
  }

  static clearUserRole(): void {
    localStorage.removeItem(this.USER_ROLE_KEY);
  }
}
