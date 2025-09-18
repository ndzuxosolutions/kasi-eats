import React, { useState, useCallback } from 'react';
import {
  Box,
  Button,
  Typography,
  IconButton,
  CircularProgress,
  Alert,
  Paper
} from '@mui/material';
import {
  CloudUpload as CloudUploadIcon,
  Delete as DeleteIcon,
  Image as ImageIcon
} from '@mui/icons-material';

const ImageUpload = ({
  currentImageUrl = null,
  onImageUpload,
  onImageDelete,
  loading = false,
  error = null,
  maxFileSize = 5 * 1024 * 1024, // 5MB
  acceptedTypes = ['image/jpeg', 'image/png', 'image/webp']
}) => {
  const [dragOver, setDragOver] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(currentImageUrl);

  const validateFile = useCallback((file) => {
    if (!file) return { valid: false, error: 'No file selected' };

    if (!acceptedTypes.includes(file.type)) {
      return {
        valid: false,
        error: `File type not supported. Please use: ${acceptedTypes.map(type => type.split('/')[1]).join(', ')}`
      };
    }

    if (file.size > maxFileSize) {
      return {
        valid: false,
        error: `File too large. Maximum size: ${Math.round(maxFileSize / (1024 * 1024))}MB`
      };
    }

    return { valid: true };
  }, [acceptedTypes, maxFileSize]);

  const handleFileSelect = useCallback(async (file) => {
    const validation = validateFile(file);
    if (!validation.valid) {
      // Handle error display
      console.error('File validation error:', validation.error);
      return;
    }

    // Create preview
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    // Upload file
    if (onImageUpload) {
      const result = await onImageUpload(file);
      if (result.success) {
        // Update preview with actual uploaded image URL
        URL.revokeObjectURL(objectUrl);
        setPreviewUrl(result.data.imageUrl);
      } else {
        // Revert preview on upload failure
        URL.revokeObjectURL(objectUrl);
        setPreviewUrl(currentImageUrl);
      }
    }
  }, [validateFile, onImageUpload, currentImageUrl]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, [handleFileSelect]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const handleFileInputChange = useCallback((e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, [handleFileSelect]);

  const handleDeleteImage = useCallback(async () => {
    if (onImageDelete) {
      const result = await onImageDelete();
      if (result.success) {
        setPreviewUrl(null);
      }
    } else {
      setPreviewUrl(null);
    }
  }, [onImageDelete]);

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {previewUrl ? (
        // Image Preview
        <Paper
          elevation={2}
          sx={{
            position: 'relative',
            display: 'inline-block',
            maxWidth: '100%'
          }}
        >
          <Box
            component="img"
            src={previewUrl}
            alt="Menu item preview"
            sx={{
              width: '100%',
              maxWidth: 300,
              height: 200,
              objectFit: 'cover',
              borderRadius: 1,
              display: 'block'
            }}
          />
          <IconButton
            onClick={handleDeleteImage}
            disabled={loading}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              bgcolor: 'rgba(255, 255, 255, 0.9)',
              '&:hover': {
                bgcolor: 'rgba(255, 255, 255, 1)',
              }
            }}
            size="small"
          >
            <DeleteIcon />
          </IconButton>
          {loading && (
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                bgcolor: 'rgba(255, 255, 255, 0.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 1
              }}
            >
              <CircularProgress />
            </Box>
          )}
        </Paper>
      ) : (
        // Upload Area
        <Paper
          elevation={dragOver ? 4 : 1}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          sx={{
            border: '2px dashed',
            borderColor: dragOver ? 'primary.main' : 'grey.300',
            borderRadius: 2,
            p: 3,
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease-in-out',
            bgcolor: dragOver ? 'action.hover' : 'background.paper',
            '&:hover': {
              borderColor: 'primary.main',
              bgcolor: 'action.hover'
            }
          }}
          component="label"
        >
          <input
            type="file"
            accept={acceptedTypes.join(',')}
            onChange={handleFileInputChange}
            style={{ display: 'none' }}
            disabled={loading}
          />

          {loading ? (
            <Box>
              <CircularProgress sx={{ mb: 2 }} />
              <Typography variant="body2" color="text.secondary">
                Uploading image...
              </Typography>
            </Box>
          ) : (
            <Box>
              <ImageIcon
                sx={{
                  fontSize: 48,
                  color: 'text.secondary',
                  mb: 2
                }}
              />
              <Typography variant="h6" gutterBottom>
                Drop an image here or click to browse
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Supports: {acceptedTypes.map(type => type.split('/')[1].toUpperCase()).join(', ')}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Maximum file size: {Math.round(maxFileSize / (1024 * 1024))}MB
              </Typography>
            </Box>
          )}
        </Paper>
      )}

      {!previewUrl && (
        <Button
          variant="outlined"
          startIcon={<CloudUploadIcon />}
          component="label"
          disabled={loading}
          sx={{ mt: 2 }}
        >
          Choose Image
          <input
            type="file"
            accept={acceptedTypes.join(',')}
            onChange={handleFileInputChange}
            style={{ display: 'none' }}
            disabled={loading}
          />
        </Button>
      )}
    </Box>
  );
};

export default ImageUpload;