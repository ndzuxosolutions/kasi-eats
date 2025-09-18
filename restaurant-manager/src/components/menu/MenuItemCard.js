import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Rating,
  Tooltip
} from '@mui/material';
import {
  Edit as EditIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon
} from '@mui/icons-material';

const StatusChip = ({ status }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'success';
      case 'draft': return 'warning';
      case 'out_of_stock': return 'error';
      default: return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active': return 'Active';
      case 'draft': return 'Draft';
      case 'out_of_stock': return 'Out of Stock';
      default: return status;
    }
  };

  return (
    <Chip
      label={getStatusLabel(status)}
      color={getStatusColor(status)}
      size="small"
    />
  );
};

const MenuItemCard = ({
  item,
  onEdit,
  onToggleStatus,
  onImageUpload,
  performanceData = null
}) => {
  const isTopPerformer = performanceData?.topPerformers?.some(p => p.itemId === item.id);
  const isLowPerformer = performanceData?.lowPerformers?.some(p => p.itemId === item.id);

  const handleToggleStatus = () => {
    const newStatus = item.status === 'active' ? 'draft' : 'active';
    onToggleStatus(item.id, newStatus);
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 3,
        },
        transition: 'all 0.2s ease-in-out'
      }}
    >
      {/* Performance Indicator */}
      {(isTopPerformer || isLowPerformer) && (
        <Box
          sx={{
            position: 'absolute',
            top: 8,
            left: 8,
            zIndex: 1,
            bgcolor: isTopPerformer ? 'success.main' : 'warning.main',
            color: 'white',
            borderRadius: '50%',
            width: 32,
            height: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Tooltip title={isTopPerformer ? 'Top Performer' : 'Low Performer'}>
            {isTopPerformer ? (
              <TrendingUpIcon fontSize="small" />
            ) : (
              <TrendingDownIcon fontSize="small" />
            )}
          </Tooltip>
        </Box>
      )}

      {/* Image or Placeholder */}
      <CardMedia
        component="div"
        sx={{
          height: 200,
          bgcolor: 'grey.100',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          '&:hover': {
            bgcolor: 'grey.200'
          }
        }}
        onClick={() => onImageUpload?.(item.id)}
      >
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        ) : (
          <Typography variant="body2" color="text.secondary">
            Click to add image
          </Typography>
        )}
      </CardMedia>

      {/* Content */}
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Typography variant="h6" component="h3" sx={{ flexGrow: 1, mr: 1 }}>
            {item.name}
          </Typography>
          <StatusChip status={item.status} />
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 1,
            display: '-webkit-box',
            WebkitBoxOrient: 'vertical',
            WebkitLineClamp: 2,
            overflow: 'hidden'
          }}
        >
          {item.description}
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography variant="h6" color="primary">
            R{item.price?.toFixed(2)}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {item.categoryName || item.category}
          </Typography>
        </Box>

        {/* Rating and Orders */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          {item.rating && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Rating value={item.rating} precision={0.1} size="small" readOnly />
              <Typography variant="caption">
                ({item.reviewCount || 0})
              </Typography>
            </Box>
          )}
          {item.ordersLast30Days !== undefined && (
            <Typography variant="caption" color="text.secondary">
              {item.ordersLast30Days} orders
            </Typography>
          )}
        </Box>

        {/* Diet and Preparation Info */}
        <Box sx={{ display: 'flex', gap: 0.5, mb: 1, flexWrap: 'wrap' }}>
          {item.isVegetarian && (
            <Chip label="Vegetarian" size="small" variant="outlined" color="success" />
          )}
          {item.isVegan && (
            <Chip label="Vegan" size="small" variant="outlined" color="success" />
          )}
          {item.isHalal && (
            <Chip label="Halal" size="small" variant="outlined" color="info" />
          )}
          {item.preparationTime && (
            <Chip
              label={`${item.preparationTime}min`}
              size="small"
              variant="outlined"
            />
          )}
        </Box>
      </CardContent>

      {/* Actions */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1, pt: 0 }}>
        <IconButton
          onClick={handleToggleStatus}
          color={item.status === 'active' ? 'primary' : 'default'}
          size="small"
        >
          <Tooltip title={item.status === 'active' ? 'Deactivate' : 'Activate'}>
            {item.status === 'active' ? <VisibilityIcon /> : <VisibilityOffIcon />}
          </Tooltip>
        </IconButton>

        <IconButton
          onClick={() => onEdit(item)}
          color="primary"
          size="small"
        >
          <Tooltip title="Edit">
            <EditIcon />
          </Tooltip>
        </IconButton>
      </Box>
    </Card>
  );
};

export default MenuItemCard;