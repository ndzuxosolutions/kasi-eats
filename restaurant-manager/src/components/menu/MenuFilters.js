import React from 'react';
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment,
  Chip,
  Paper
} from '@mui/material';
import {
  Search as SearchIcon,
  Clear as ClearIcon
} from '@mui/icons-material';

const MenuFilters = ({
  searchTerm,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  statusFilter,
  onStatusChange,
  categories = [],
  menuStats = {}
}) => {
  const handleClearSearch = () => {
    onSearchChange('');
  };

  const statusOptions = [
    { value: 'all', label: 'All Status', count: menuStats.totalItems || 0 },
    { value: 'active', label: 'Active', count: null },
    { value: 'draft', label: 'Draft', count: null },
    { value: 'out_of_stock', label: 'Out of Stock', count: null }
  ];

  return (
    <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        {/* Search Field */}
        <TextField
          label="Search menu items"
          variant="outlined"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          sx={{ minWidth: 250, flexGrow: 1 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            endAdornment: searchTerm && (
              <InputAdornment position="end">
                <ClearIcon
                  sx={{ cursor: 'pointer', color: 'text.secondary' }}
                  onClick={handleClearSearch}
                />
              </InputAdornment>
            )
          }}
          placeholder="Search by name or description..."
        />

        {/* Category Filter */}
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={categoryFilter}
            onChange={(e) => onCategoryChange(e.target.value)}
            label="Category"
          >
            <MenuItem value="all">
              <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <span>All Categories</span>
                <Chip size="small" label={menuStats.totalCategories || 0} />
              </Box>
            </MenuItem>
            {categories.map((category) => (
              <MenuItem key={category.id} value={category.id}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <span>{category.name}</span>
                  <Chip size="small" label={category.itemCount || 0} />
                </Box>
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Status Filter */}
        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            label="Status"
          >
            {statusOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <span>{option.label}</span>
                  {option.count !== null && (
                    <Chip size="small" label={option.count} />
                  )}
                </Box>
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Active Filters Display */}
      {(searchTerm || categoryFilter !== 'all' || statusFilter !== 'all') && (
        <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          {searchTerm && (
            <Chip
              label={`Search: "${searchTerm}"`}
              onDelete={handleClearSearch}
              variant="outlined"
              size="small"
            />
          )}
          {categoryFilter !== 'all' && (
            <Chip
              label={`Category: ${categories.find(c => c.id === categoryFilter)?.name || categoryFilter}`}
              onDelete={() => onCategoryChange('all')}
              variant="outlined"
              size="small"
            />
          )}
          {statusFilter !== 'all' && (
            <Chip
              label={`Status: ${statusOptions.find(s => s.value === statusFilter)?.label || statusFilter}`}
              onDelete={() => onStatusChange('all')}
              variant="outlined"
              size="small"
            />
          )}
        </Box>
      )}
    </Paper>
  );
};

export default MenuFilters;