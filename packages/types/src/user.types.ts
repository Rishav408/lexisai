// ─────────────────────────────────────────
// User / Firm / Role types
// ─────────────────────────────────────────

export type UserRole = 'ADMIN' | 'LAWYER' | 'PARALEGAL' | 'GUEST';
export type FirmPlan = 'FREE' | 'PRO' | 'ENTERPRISE';

export interface Firm {
  id: string;
  name: string;
  slug: string;
  plan: FirmPlan;
  dataRegion: string;
  createdAt: string;
}

export interface User {
  id: string;
  firmId: string;
  email: string;
  name: string | null;
  role: UserRole;
  image: string | null;
  emailVerified: string | null;
  createdAt: string;
  updatedAt: string;
  firm?: Firm;
}

export interface JwtPayload {
  sub: string;       // userId
  firmId: string;
  email: string;
  role: UserRole;
  iat: number;
  exp: number;
}

export interface AuthSession {
  user: User;
  accessToken: string;
  expires: string;
}
