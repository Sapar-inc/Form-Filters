import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from '@mui/material';
import type { Filters } from 'types/index';

type Props = {
  defaultValues: Filters;
  onReset: () => void;
  onSubmit: (filters: Filters) => void;
};

const FormFilters = ({ defaultValues, onReset, onSubmit }: Props) => {
  const {
    handleSubmit,
    register,
    reset,
    watch,
    setValue,
  } = useForm<Filters>({
    defaultValues, // ← теперь всё корректно
  });

  useEffect(() => {
    onSubmit(defaultValues);
  }, [defaultValues, onSubmit]);

  const submitHandler = (data: Filters) => {
    const cleaned: Filters = {};

    if (data.fullName?.trim()) {
      cleaned.fullName = data.fullName.trim();
    }
    if (data.status) {
      cleaned.status = Array.isArray(data.status) ? data.status : [data.status];
    }
    if (data.category?.length) {
      cleaned.category = data.category;
    }
    if (data.dateRange?.from || data.dateRange?.to) {
      cleaned.dateRange = {
        from: data.dateRange?.from ?? '',
        to: data.dateRange?.to ?? '',
      };
    }
    onSubmit(cleaned);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(submitHandler)}
      sx={{
        p: 2, borderRadius: 2, boxShadow: 2, bgcolor: 'background.paper',
      }}
    >
      <Stack spacing={2}>
        <TextField label="Full name" variant="outlined" {...register('fullName')} />

        <FormControl>
          <FormLabel>Status</FormLabel>
          <FormGroup row>
            {['active', 'inactive'].map((status) => (
              <FormControlLabel
                key={status}
                control={(
                  <Checkbox
                    checked={watch('status')?.includes(status) || false}
                    onChange={(e) => {
                      const current = watch('status') || [];
                      const updated = e.target.checked
                        ? [...current, status]
                        : current.filter((s) => s !== status);

                      setValue('status', updated);
                    }}
                  />
                    )}
                label={status.charAt(0).toUpperCase() + status.slice(1)}
              />
            ))}
          </FormGroup>
        </FormControl>

        <FormControl>
          <FormLabel>Category</FormLabel>
          <Select defaultValue={[]} multiple {...register('category')}>
            <MenuItem value="typeA">Type A</MenuItem>
            <MenuItem value="typeB">Type B</MenuItem>
            <MenuItem value="typeC">Type C</MenuItem>
          </Select>
        </FormControl>

        <Stack direction="row" spacing={2}>
          <TextField InputLabelProps={{ shrink: true }} label="Date from" type="date" {...register('dateRange.from')} />
          <TextField InputLabelProps={{ shrink: true }} label="Date to" type="date" {...register('dateRange.to')} />
        </Stack>

        <Stack direction="row" spacing={2}>
          <Button type="submit" variant="contained">Apply</Button>
          <Button
            color="error"
            onClick={() => {
              reset();
              onSubmit({});
              onReset();
            }}
            variant="outlined"
          >
            Reset
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default FormFilters;
