import { IconSearch, IconFilter } from "@tabler/icons-react";
import styles from "./search-and-filter-bar.module.css";

interface SearchAndFilterBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  dateFilter: string;
  onDateFilterChange: (d: string) => void;
  totalCount: number;
}

export function SearchAndFilterBar({
  query,
  onQueryChange,
  dateFilter,
  onDateFilterChange,
  totalCount,
}: SearchAndFilterBarProps) {
  return (
    <div className={styles.bar}>
      <div className={styles.searchWrap}>
        <IconSearch size={15} className={styles.searchIcon} />
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search platform, number..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </div>

      <div className={styles.filterWrap}>
        <IconFilter size={14} className={styles.filterIcon} />
        <select
          className={styles.dateSelect}
          value={dateFilter}
          onChange={(e) => onDateFilterChange(e.target.value)}
        >
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="all">All Time</option>
        </select>
      </div>

      <span className={styles.count}>{totalCount} entries</span>
    </div>
  );
}
