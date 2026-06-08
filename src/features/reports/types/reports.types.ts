
export type ReportStatus =
  | 'drafted'
  | 'created'
  | 'processing'
  | 'delivered';

export interface ReportFile {
  id: number;
  createdAt: string;
  updatedAt: string;
  filename: string;
  groupId: number;
}

export interface Image {
  id: number;
  createdAt: string;
  updatedAt: string;
  type: string;
  pictureType: string;
  activationStatus: string;
  title: string;
  description: string | null;
  senderId: number | null;
  ticketId: number | null;
  userId: number | null;
  userModificationId: number | null;
  buildingSupervisionReportId: number | null;
  reportTranscriptId: number | null;
  buildingId: number | null;
  buildingModificationId: number | null;
  checklistPhraseAnswerId: number | null;
  chatMessageId: number | null;
  slideshowId: number | null;
  files: ReportFile[];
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
  municipalityDistrictCount: number;
}

export interface Organization {
  id: number;
  createdAt: string;
  updatedAt: string;
  type: string;
  title: string;
  district: number | null;
  canSendReportTo: number;
  canBeSupplied: number;
  cityId: number;
  addressId: number;
  address: Address;
  city: City;
}

export interface BuildingSupervisor {
  id: number;
  createdAt: string;
  updatedAt: string;
  type: string;
  activationStatus: string;
  firstName: string;
  lastName: string;
  mobile?: string;
}

export interface Address {
  id: number;
  createdAt: string;
  updatedAt: string;
  type: string;
  title: string;
  text: string;
  location: string | null;
  isFavorite: number;
  userId: number | null;
  [key: string]: any;
}

export interface SupplyMeeting {
  dateAndTime?: {
    start?: string;
  };
  address?: Address;
  [key: string]: any;
}

export interface Building {
  id: number;
  createdAt: string;
  updatedAt: string;
  status: string;
  buildingType: string;
  buildingGroup: string;
  uniqueCode: string;
  reconstructionCode: string;
  buildingPlanNumber: string;
  buildingPermitNumber: string | null;
  buildingFileNumber: string | null;
  buildingArea: number;
  permittedFloorsCount: number;
  permittedBuiltArea: number;
  municipalityDistrict: number;
  location: string;
}

export interface BuildingSupervision {
  id: number;
  createdAt: string;
  updatedAt: string;
  status: string;
  substituteRejectionMessage: string | null;
  supervisionStartDate: string;
  supervisionEndDate: string;
  buildingSupervisoryField: string;
  buildingId: number;
  buildingSupervisorId: number;
  building: Building;
  buildingSupervisor: BuildingSupervisor;
}

export interface PdfData {
  files: ReportFile[];
}

export interface Report {
  id: number;
  createdAt: string;
  updatedAt: string;
  type: string;
  supervisionStart: string | null;
  supervisionEnd: string | null;
  reportLevel: string | null;
  floor: string;
  violation: string | null;
  inspectionDate: string;
  number: string;
  electronicNumber: string;
  title: string;
  status: ReportStatus;
  supplierType: string;
  subscriptionPlanLevel: number;
  checklistId: number | null;
  buildingConstructionSubStageId: number;
  buildingSupervisionId: number;
  buildingConstructionLevelId: number | null;
  buildingSupervision: BuildingSupervision;
  supplyMeeting?: SupplyMeeting;
  pdf?: PdfData;
}

export interface ReportTranscript {
  id: number;
  createdAt: string;
  updatedAt: string;
  status: ReportStatus;
  isMainTranscript: number;
  organizationId: number;
  reportId: number;
  images: Image | null;
  organization: Organization;
  report: Report;
}

export interface ReportListResponse {
  pageCount: number;
  page: number;
  size: number;
  totalCount: number;
  data: ReportTranscript[];
}

export type OrganizationType =
  | 'other'
  | 'municipality'
  | 'engineeringOrganization'
  | 'laborDepartment'
  | 'buildingOwner'
  | 'competentExecutor';

export interface ReportListFilters {
  order?: 'DESC' | 'ASC';
  sortby?: 'createdAt' | 'updatedAt';
  pagination?: boolean;
  size?: number;
  page?: number;
  supplierTypes?: string;
  cityid?: string;
  statuses?: string;
  searchTerm?: string;
  searchBy?: string;
  fromDate?: string;
  toDate?: string;
  organizationType?: OrganizationType;
}

export interface StampedFile {
  id: number;
  createdAt: string;
  updatedAt: string;
  filename: string;
  type: string;
  title?: string;
  reportTranscriptId: number;
}

export interface StampedFileGroup {
  id: number;
  createdAt: string;
  updatedAt: string;
  type: string;
  title?: string;
  reportTranscriptId: number;
  files: StampedFile[];
}

export interface StampedFilesResponse {
  pageCount: number;
  page: number;
  size: number;
  totalCount: number;
  data: StampedFileGroup[];
}

export interface StagedFile {
  id: string;
  file: File;
  name: string;
}
