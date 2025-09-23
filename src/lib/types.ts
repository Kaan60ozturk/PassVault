export type PasswordEntry = {
  id: string;
  value: string;
  startDate: string; // ISO string
  endDate: string | null; // ISO string or null
  expiryDate?: string | null; // ISO string or null
};

export type Application = {
  id: string;
  name: string;
  category?: string;
  passwords: PasswordEntry[];
  icon: string; // Lucide icon name
};
