export interface ApiError {
  message: string;
  status: number;
  statusText: string;
  timestamp: Date;
  url?: string;
  details?: Record<string, unknown>;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;

  meta?: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
  };
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface FileUploadResponse {
  fileUrl: string;
  fileName: string;
  fileSize: number;
  uploadedAt: Date;
}
