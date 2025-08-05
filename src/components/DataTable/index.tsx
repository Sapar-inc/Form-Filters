import {
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import type {
  DataItem,
  Sort,
  SortField,
} from 'types';

import { formatDisplayDate } from 'utils/formatDate';

type Props = {
  data: DataItem[];
  loading: boolean;
  onSortChange: (field: SortField | '') => void;
  sort: Sort;
};

const DataTable = ({
  data,
  loading,
  onSortChange,
  sort,
}: Props) => {
  const renderArrow = (field: Sort['field']) => {
    if (sort.field !== field) {
      return '';
    }
    if (sort.order === 'asc') {
      return '↑';
    }
    if (sort.order === 'desc') {
      return '↓';
    }

    return '';
  };

  return (
    <TableContainer component={Paper} sx={{ mt: 4 }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell onClick={() => onSortChange('id')} sx={{ cursor: 'pointer' }}>
              ID
              {' '}
              {renderArrow('id')}
            </TableCell>
            <TableCell onClick={() => onSortChange('fullName')} sx={{ cursor: 'pointer' }}>
              Full Name
              {' '}
              {renderArrow('fullName')}
            </TableCell>
            <TableCell onClick={() => onSortChange('date')} sx={{ cursor: 'pointer' }}>
              Date
              {' '}
              {renderArrow('date')}
            </TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Category</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell align="center" colSpan={5}>
                <CircularProgress size={24} />
              </TableCell>
            </TableRow>
          ) : (
            data.map((row) => (
              <TableRow key={row.id} hover>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.fullName}</TableCell>
                <TableCell>{formatDisplayDate(row.date)}</TableCell>
                <TableCell>{row.status}</TableCell>
                <TableCell>{row.category}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

    </TableContainer>
  );
};

export default DataTable;
