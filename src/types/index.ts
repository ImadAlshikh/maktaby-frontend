export type User = {
  id: string;
  email: string;
  name?: string;
  surname?: string;
  phone?: string;
  identityNo?: string;
  isActive: boolean;
};

export type Client = {
  id: string;
  tenantId: string;
  email: string;
  name?: string;
  surname?: string;
  phone?: string;
  identityNo?: string;
};

export type Lawyer = {
  id: string;
  userId: string;
  tenantId: string;
  user: User;
};

export type Assistant = {
  id: string;
  userId: string;
  tenantId: string;
  user: User;
};

export type Court = {
  id: string;
  name: string;
  city?: string;
  type?: string;
};

export type CaseFile = {
  id: string;
  title: string;
  url: string;
  uploadedAt: string;
};

// Based on Prisma Enums
export enum CaseStatus {
  OPEN = "OPEN",
  IN_PROGRESS = "IN_PROGRESS",
  CLOSED = "CLOSED",
  ON_HOLD = "ON_HOLD",
}

export enum CaseCategory {
  LITIGATION = "LITIGATION",
  CORPORATE = "CORPORATE",
  FAMILY = "FAMILY",
  CRIMINAL = "CRIMINAL",
  REAL_ESTATE = "REAL_ESTATE",
  INTELLECTUAL_PROPERTY = "INTELLECTUAL_PROPERTY",
}

export const caseCategoryLabels: Record<CaseCategory, string> = {
  LITIGATION: "تقاضي",
  CORPORATE: "شركات",
  FAMILY: "أحوال شخصية",
  CRIMINAL: "جنائي",
  REAL_ESTATE: "عقاري",
  INTELLECTUAL_PROPERTY: "ملكية فكرية",
};

export type AssignmentRole = "LEAD" | "SUPPORT" | "ASSISTANT";

export type CaseLawyer = {
  id: string;
  name?: string;
  surname?: string;
  email: string;
  phone?: string;
};

export type CaseAssistant = {
  id: string;
  name?: string;
  surname?: string;
  email: string;
  phone?: string;
  role: AssignmentRole;
};

export type CaseClient = {
  id: string;
  name?: string;
  surname?: string;
  email: string;
  phone?: string;
};

export type Case = {
  id: string;
  title: string;
  description?: string;
  status?: CaseStatus;
  category?: CaseCategory;
  caseNumber?: string;
  defendant?: string;
  createdAt: string;
  updatedAt: string;
  client?: CaseClient;
  lawyers: CaseLawyer[];
  assistants: CaseAssistant[];
  court?: Court;
  files: CaseFile[];
};
