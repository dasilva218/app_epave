export type UserRole = "USER" | "ADMIN";

export interface RoleRedirectConfig {
  USER: string;
  ADMIN: string;
  default?: string;
}