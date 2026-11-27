'use client';
import ListToolbar, { STATUS_FILTER_OPTIONS } from '@/components/common/list-toolbar';
import { Status } from '@pms/types';

export interface StoreFilterValue {
  search: string;
  /** `null` means "everything except Trash", which is what the API does when status is omitted - same as brands and categories. */
  status: Status | null;
}

export const DEFAULT_STORE_FILTER: StoreFilterValue = {
  search: '',
  status: null,
};

interface StoreFilterProps {
  value: StoreFilterValue;
  onChange: (patch: Partial<StoreFilterValue>) => void;
  onReset: () => void;
  /** Total matching records, shown beside the status select. */
  total?: number;
  loading?: boolean;
}

// Store-specific wiring of the shared ListToolbar: search and status only - stores have no card view or server-side sort.
export default function StoreFilter({ value, onChange, onReset, total, loading }: StoreFilterProps) {
  const isFiltered = value.search !== DEFAULT_STORE_FILTER.search || value.status !== DEFAULT_STORE_FILTER.status;

  return (
    <ListToolbar<Status | null>
      search={{ value: value.search, onChange: (search) => onChange({ search }), placeholder: 'Search by store name or code…' }}
      status={{ value: value.status, onChange: (status) => onChange({ status }), options: STATUS_FILTER_OPTIONS, total, loading }}
      isFiltered={isFiltered}
      onReset={onReset}
    />
  );
}
