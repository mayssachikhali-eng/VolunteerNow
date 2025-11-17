// src/app/models/user.model.ts
export interface UserModel {
  id: number;
  name: string;
  role: 'volunteer' | 'organization' | 'admin' | 'public';
  orgId?: number; // si organisation
}
