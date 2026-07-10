import { User } from "./auth";

export interface UserProfile extends User {
  bio?: string;
  avatarUrl?: string;
  company?: string;
  website?: string;
  apiKeysCount?: number;
}
