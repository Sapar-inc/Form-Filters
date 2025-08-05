import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import DataTable from 'components/DataTable';
import FormFilters from 'components/FormFilters';
import { Pagination } from 'components/Pagination';
import { defaultFilters } from 'constants/defaultFilters';
import { API_CONFIG } from 'components/pages/Home/config';
import type {
  DataItem,
  Filters,
  PaginationParams,
  ServerResponse,
  Sort,
  SortField,
  SortOrder,
} from 'types';

const URL = API_CONFIG;

const Home = () => {
  const [data, setData] = useState<DataItem[]>([]);
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [sort, setSort] = useState<Sort>({ field: '', order: 'none' });
  const [pagination, setPagination] = useState<PaginationParams>({ page: 1, pageSize: 10 });
  const [loading, setLoading] = useState<boolean>(false);
  const [totalPages, setTotalPages] = useState<number>(0);

  const handleSubmit = useCallback((newFilters: Filters) => {
    setPagination((prev) => ({ ...prev, page: 1 }));
    setFilters(newFilters);
  }, []);

  const handleReset = useCallback(() => {
    setFilters(defaultFilters);
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const payload = {
        filters,
        sort,
        pagination,
      };

      const cleanedFilters = Object.fromEntries(
        Object.entries(payload.filters || {}).filter(([, v]) => {
          if (Array.isArray(v)) {
            return v.length > 0;
          }

          return v !== '' && v != null;
        }),
      );

      const cleanedPayload = {
        ...payload,
        filters: cleanedFilters,
      };

      const response = await axios.post<ServerResponse>(URL, cleanedPayload);

      setData(response.data.data);
      setTotalPages(response.data.pagination.totalPages);
    } catch (error) {
      console.error('Ошибка при загрузке данных', error);
    } finally {
      setLoading(false);
    }
  }, [
    filters,
    sort,
    pagination,
  ]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div>
      <FormFilters
        defaultValues={defaultFilters}
        onReset={handleReset}
        onSubmit={handleSubmit as (filters: Filters) => void}
      />

      <DataTable
        data={data}
        loading={loading}
        onSortChange={(field: SortField | '') => {
          setSort((prev) => {
            let newOrder: SortOrder = 'asc';

            if (prev.field === field) {
              if (prev.order === 'asc') {
                newOrder = 'desc';
              } else if (prev.order === 'desc') {
                newOrder = 'none';
              } else {
                newOrder = 'asc';
              }
            }

            return { field, order: newOrder };
          });
        }}
        sort={sort}
      />

      <Pagination
        currentPage={pagination.page}
        onPageChange={(page: number) => setPagination((prev: PaginationParams) => ({ ...prev, page }))}
        onRowsPerPageChange={(pageSize: number) => setPagination((prev: PaginationParams) => ({ ...prev, pageSize, page: 1 }))}
        rowsPerPage={pagination.pageSize}
        totalPages={totalPages}
      />

    </div>
  );
};

export default Home;
