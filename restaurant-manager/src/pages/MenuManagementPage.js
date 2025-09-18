import React, { useState } from 'react';
import {
  Box,
  Grid,
  Typography,
  Fab,
  Alert,
  CircularProgress
} from '@mui/material';
import {
  Add as AddIcon
} from '@mui/icons-material';
import { useMenu } from '../hooks/useMenu';
import MenuStats from '../components/menu/MenuStats';
import MenuFilters from '../components/menu/MenuFilters';
import MenuItemCard from '../components/menu/MenuItemCard';
import MenuItemDialog from '../components/menu/MenuItemDialog';

const MenuManagementPage = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Get restaurant ID from context or auth
  const restaurantId = 'rest-001'; // TODO: Get from auth context

  // Use the custom menu hook
  const {
    menuItems,
    categories,
    performance,
    menuStats,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    categoryFilter,
    setCategoryFilter,
    statusFilter,
    setStatusFilter,
    createItem,
    updateItem,
    toggleItemStatus,
    uploadItemImage
  } = useMenu(restaurantId);

  const handleEditItem = (item) => {
    setSelectedItem(item);
    setOpenDialog(true);
  };

  const handleAddItem = () => {
    setSelectedItem(null);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedItem(null);
  };

  const handleSaveItem = async (itemData) => {
    try {
      if (selectedItem) {
        await updateItem(selectedItem.id, itemData);
      } else {
        await createItem(itemData);
      }
      setOpenDialog(false);
      setSelectedItem(null);
    } catch (err) {
      console.error('Error saving item:', err);
    }
  };

  const handleToggleStatus = async (itemId, newStatus) => {
    try {
      await toggleItemStatus(itemId, newStatus);
    } catch (err) {
      console.error('Error toggling status:', err);
    }
  };

  const handleImageUpload = async (itemId, file) => {
    try {
      const result = await uploadItemImage(itemId, file);
      return result;
    } catch (err) {
      console.error('Error uploading image:', err);
      return { success: false, error: err.message };
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
      {/* Page Header */}
      <Typography variant="h4" component="h1" gutterBottom>
        Menu Management
      </Typography>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Menu Statistics */}
      <MenuStats
        menuStats={menuStats}
        performance={performance}
        loading={loading}
      />

      {/* Menu Filters */}
      <MenuFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        categories={categories}
        menuStats={menuStats}
      />

      {/* Menu Items Grid */}
      <Grid container spacing={3} sx={{ mb: 10 }}>
        {menuItems.map((item) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
            <MenuItemCard
              item={item}
              onEdit={handleEditItem}
              onToggleStatus={handleToggleStatus}
              onImageUpload={handleImageUpload}
              performanceData={performance}
            />
          </Grid>
        ))}
      </Grid>

      {/* Empty State */}
      {menuItems.length === 0 && !loading && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No menu items found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {searchTerm || categoryFilter !== 'all' || statusFilter !== 'all'
              ? 'Try adjusting your filters or search terms'
              : 'Start by adding your first menu item'
            }
          </Typography>
          <Fab
            color="primary"
            variant="extended"
            onClick={handleAddItem}
          >
            <AddIcon sx={{ mr: 1 }} />
            Add First Item
          </Fab>
        </Box>
      )}

      {/* Floating Action Button */}
      {menuItems.length > 0 && (
        <Fab
          color="primary"
          aria-label="add"
          sx={{ position: 'fixed', bottom: 16, right: 16 }}
          onClick={handleAddItem}
        >
          <AddIcon />
        </Fab>
      )}

      {/* Menu Item Dialog */}
      <MenuItemDialog
        open={openDialog}
        onClose={handleCloseDialog}
        onSave={handleSaveItem}
        item={selectedItem}
        categories={categories}
        loading={loading}
        error={error}
      />
    </Box>
  );
};

export default MenuManagementPage;