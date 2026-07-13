export interface UserSettings {
  theme: string;
  notifications: boolean;
  language: string;
  timezone: string;
  defaultView: string;
  itemsPerPage: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  avatar: string;
  settings: UserSettings;
}