
export interface LoginCredentials {
  username: string;
  password: string;
}

export interface Province {
  id: number;
  createdAt: string;
  updatedAt: string;
  title: string;
  slug: string;
}

export interface City {
  id: number;
  createdAt: string;
  updatedAt: string;
  title: string;
  slug: string;
  provinceId: number;
  province: Province;
}

export interface File {
  id: number;
  createdAt: string;
  updatedAt: string;
  filename: string;
  groupId: number;
}

export interface ProfileImage {
  id: number;
  createdAt: string;
  updatedAt: string;
  type: string;
  pictureType: string;
  activationStatus: string;
  title: string;
  description: string;
  userId: number;
  files: File[];
}

export interface FileGroup {
  id: number;
  createdAt: string;
  updatedAt: string;
  type: string;
  pictureType: string;
  activationStatus: string;
  title: string;
  description: string;
  userId: number;
  files: File[];
}

export interface Wallet {
  id: number;
  createdAt: string;
  updatedAt: string;
  amount: number;
  userId: number;
}

export interface AdminDetails {
  id: number;
  createdAt: string;
  updatedAt: string;
  role: string;
}

export interface BuildingSupervisorDetails {
  id: number;
  createdAt: string;
  updatedAt: string;
  address: string;
  fatherName: string;
  birthCertificateNumber: string;
  birthCertificateIssuePlace: string;
  occupationLicenseNumber: string;
  grade: number;
  location: string;
  buildingSupervisoryField: string;
  occupationLicenseImage: ProfileImage;
  buildingCount: number;
  reportCount: number;
  reportTranscriptCount: number;
}

export interface BuildingOwnerDetails {
  id: number;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: number;
  createdAt: string;
  updatedAt: string;
  type: string;
  activationStatus: string;
  firstName: string;
  lastName: string;
  gender: string;
  mobile: string;
  email: string;
  nationalCode: string;
  username: string;
  cityId: number;
  hasCompleteInformation: boolean;
  incompleteFields: string[];
  hasPassword: boolean;
  lastActivityDate: string;
  city: City;
  profileImage: ProfileImage;
  fileGroups: FileGroup[];
  wallet: Wallet;
  adminDetails: AdminDetails;
  buildingSupervisorDetails: BuildingSupervisorDetails;
  buildingOwnerDetails: BuildingOwnerDetails;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

export interface AuthErrorResponse {
  statusCode: number;
  message: string;
  error: string;
}

export interface StoredAuthData {
  accessToken: string;
  user: Pick<User, 'id' | 'username' | 'city'>;
}
