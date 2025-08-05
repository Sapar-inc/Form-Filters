export const formatDisplayDate = (date: string): string => {
  const [
    year,
    month,
    day,
  ] = date.split('-');

  return `${day}-${month}-${year}`;
};

export interface Filters {
  status?: string[];
  category?: string[];
  fullName?: string;
  dateRange?: {
    from: string;
    to: string;
  };
}

export type SortField = 'id' | 'fullName' | 'date';

export type SortOrder = 'asc' | 'desc';

export interface Sort {
  field: SortField;
  order: SortOrder;
}

export interface Pagination {
  page: number;
  pageSize: number;
}

export interface RequestPayload {
  filters?: Filters;
  sort?: Sort;
  pagination?: Pagination;
}

export interface DataItem {
  id: number;
  fullName: string;
  date: string;
  status: string;
  category: string;
}

export interface ServerResponse {
  data: DataItem[];
  pagination: {
    page: number;
    pageSize: number;
    totalPages: number;
    totalRecords: number;
  };
  sort: Sort;
}
