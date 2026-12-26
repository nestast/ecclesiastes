export type IdentityReviewStatus =
  | "unverified"
  | "pending-review"
  | "verified"
  | "rejected";

export interface Person {
  id: string;
  displayName: string;
  identityReviewStatus: IdentityReviewStatus;
}

export interface Member {
  id: string;
  personId: string;
  entityId: string;
  status: "active" | "inactive" | "archived";
}

export interface AppUser {
  id: string;
  memberId: string | null;
  status: "active" | "inactive";
}

export * from "./policies.js";

export const institutionLevels = [
  "Internationale",
  "Territoriale",
  "Régionale",
  "Champ apostolique",
  "District",
  "Communauté"
] as const;
