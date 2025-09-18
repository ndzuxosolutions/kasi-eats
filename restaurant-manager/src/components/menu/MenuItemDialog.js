import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Box,
  Typography,
  Alert,
  InputAdornment,
  Slider
} from '@mui/material';
import ImageUpload from './ImageUpload';

const MenuItemDialog = ({
  open,
  onClose,
  onSave,
  item = null,
  categories = [],
  loading = false,
  error = null
}) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    status: 'draft',
    isVegetarian: false,
    isVegan: false,
    isHalal: false,
    preparationTime: 15,
    spiceLevel: null,
    imageUrl: null
  });

  const [imageLoading, setImageLoading] = useState(false);
  const [imageError, setImageError] = useState(null);

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name || '',
        description: item.description || '',
        price: item.price?.toString() || '',
        category: item.category || '',
        status: item.status || 'draft',
        isVegetarian: item.isVegetarian || false,
        isVegan: item.isVegan || false,
        isHalal: item.isHalal || false,
        preparationTime: item.preparationTime || 15,
        spiceLevel: item.spiceLevel || null,
        imageUrl: item.imageUrl || null
      });
    } else {
      setFormData({
        name: '',
        description: '',
        price: '',
        category: categories[0]?.id || '',
        status: 'draft',
        isVegetarian: false,
        isVegan: false,
        isHalal: false,
        preparationTime: 15,
        spiceLevel: null,
        imageUrl: null
      });
    }
    setImageError(null);
  }, [item, categories, open]);

  const handleInputChange = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSliderChange = (field) => (event, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = async (file) => {
    setImageLoading(true);
    setImageError(null);

    try {
      const formDataUpload = new FormData();
      formDataUpload.append('image', file);

      const result = { success: true, data: { imageUrl: URL.createObjectURL(file) } };

      if (result.success) {
        setFormData(prev => ({ ...prev, imageUrl: result.data.imageUrl }));
        return result;
      } else {
        throw new Error('Failed to upload image');
      }
    } catch (err) {
      setImageError(err.message);
      return { success: false, error: err.message };
    } finally {
      setImageLoading(false);
    }
  };

  const handleImageDelete = async () => {
    setFormData(prev => ({ ...prev, imageUrl: null }));
    return { success: true };
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const itemData = {
      ...formData,
      price: parseFloat(formData.price) || 0,
      spiceLevel: formData.spiceLevel === '' ? null : formData.spiceLevel
    };

    onSave(itemData);
  };

  const isFormValid = () => {
    return formData.name.trim() &&
           formData.description.trim() &&
           formData.price &&
           formData.category &&
           parseFloat(formData.price) > 0;
  };

  const selectedCategory = categories.find(cat => cat.id === formData.category);
  const isCurryCategory = selectedCategory?.name?.toLowerCase().includes('curry') ||
                         selectedCategory?.id === 'curries';

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        component: 'form',
        onSubmit: handleSubmit
      }}
    >
      <DialogTitle>
        {item ? 'Edit Menu Item' : 'Add New Menu Item'}
      </DialogTitle>

      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Grid container spacing={3} sx={{ mt: 1 }}>
          {/* Basic Information */}
          <Grid item xs={12}>
            <Typography variant="h6" gutterBottom>
              Basic Information
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              label="Item Name"
              value={formData.name}
              onChange={handleInputChange('name')}
              fullWidth
              required
              placeholder="e.g., Beef Stew with Pap"
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <FormControl fullWidth required>
              <InputLabel>Category</InputLabel>
              <Select
                value={formData.category}
                onChange={handleInputChange('category')}
                label="Category"
              >
                {categories.map(category => (
                  <MenuItem key={category.id} value={category.id}>
                    {category.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Description"
              value={formData.description}
              onChange={handleInputChange('description')}
              fullWidth
              multiline
              rows={3}
              required
              placeholder="Describe your dish, ingredients, and what makes it special..."
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              label="Price"
              value={formData.price}
              onChange={handleInputChange('price')}
              type="number"
              inputProps={{ min: 0, step: 0.01 }}
              InputProps={{
                startAdornment: <InputAdornment position="start">R</InputAdornment>
              }}
              fullWidth
              required
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={formData.status}
                onChange={handleInputChange('status')}
                label="Status"
              >
                <MenuItem value="draft">Draft</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="out_of_stock">Out of Stock</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          {/* Food Details */}
          <Grid item xs={12}>
            <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
              Food Details
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography gutterBottom>
              Preparation Time: {formData.preparationTime} minutes
            </Typography>
            <Slider
              value={formData.preparationTime}
              onChange={handleSliderChange('preparationTime')}
              min={5}
              max={60}
              step={5}
              marks={[
                { value: 5, label: '5min' },
                { value: 15, label: '15min' },
                { value: 30, label: '30min' },
                { value: 60, label: '60min' }
              ]}
              valueLabelDisplay="auto"
            />
          </Grid>

          {isCurryCategory && (
            <Grid item xs={12} md={6}>
              <Typography gutterBottom>
                Spice Level: {formData.spiceLevel ? `${formData.spiceLevel}/5` : 'Not set'}
              </Typography>
              <Slider
                value={formData.spiceLevel || 1}
                onChange={handleSliderChange('spiceLevel')}
                min={1}
                max={5}
                step={1}
                marks={[
                  { value: 1, label: 'Mild' },
                  { value: 2, label: 'Medium' },
                  { value: 3, label: 'Hot' },
                  { value: 4, label: 'Very Hot' },
                  { value: 5, label: 'Extreme' }
                ]}
                valueLabelDisplay="auto"
              />
            </Grid>
          )}

          {/* Dietary Options */}
          <Grid item xs={12}>
            <Typography variant="h6" gutterBottom sx={{ mt: 1 }}>
              Dietary Options
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.isVegetarian}
                    onChange={handleInputChange('isVegetarian')}
                  />
                }
                label="Vegetarian"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.isVegan}
                    onChange={handleInputChange('isVegan')}
                  />
                }
                label="Vegan"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.isHalal}
                    onChange={handleInputChange('isHalal')}
                  />
                }
                label="Halal"
              />
            </Box>
          </Grid>

          {/* Image Upload */}
          <Grid item xs={12}>
            <Typography variant="h6" gutterBottom sx={{ mt: 1 }}>
              Item Image
            </Typography>
            <ImageUpload
              currentImageUrl={formData.imageUrl}
              onImageUpload={handleImageUpload}
              onImageDelete={handleImageDelete}
              loading={imageLoading}
              error={imageError}
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose}>
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={!isFormValid() || loading}
        >
          {loading ? 'Saving...' : (item ? 'Update Item' : 'Add Item')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default MenuItemDialog;