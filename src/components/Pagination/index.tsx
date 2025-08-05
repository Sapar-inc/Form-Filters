import type { FC } from 'react';
import type { SelectChangeEvent } from '@mui/material';
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from '@mui/material';
import type { PaginationProps } from 'components/Pagination/type';
import { ROWS_PER_PAGE_OPTIONS } from 'constants/constPagination';

export const Pagination: FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  rowsPerPage,
  onRowsPerPageChange,
}) => {
  const handleRowsPerPageChange = (event: SelectChangeEvent<string>) => {
    const value = Number(event.target.value);

    if (!Number.isNaN(value)) {
      onRowsPerPageChange(value);
    }
  };

  return (
    <Stack alignItems="center" direction="row" justifyContent="center" mt={4} spacing={4}>
      <Button
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        variant="outlined"
      >
        ← Prev
      </Button>

      <Typography>
        {currentPage}
        {' '}
        /
        {totalPages}
      </Typography>

      <Button
        color="error"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        variant="contained"
      >
        Next →
      </Button>

      <FormControl size="small" sx={{ minWidth: 160 }}>
        <InputLabel id="rows-per-page-label">Rows per page</InputLabel>
        <Select
          id="rows-per-page"
          label="Rows per page"
          labelId="rows-per-page-label"
          onChange={handleRowsPerPageChange}
          value={rowsPerPage.toString()}
        >
          {ROWS_PER_PAGE_OPTIONS.map((option) => (
            <MenuItem key={option} value={option.toString()}>
              {option}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Stack>
  );
};
