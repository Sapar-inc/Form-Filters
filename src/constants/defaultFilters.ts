import type { Filters } from 'types';

export const defaultFilters: Filters = {
  fullName: '',
  status: [],
  category: [],
  dateRange: {
    from: '',
    to: '',
  },
};
