import React from 'react'
import {
  Modal,
  Box,
  Typography,
  IconButton,
  Divider,
  Chip,
  Tooltip,
} from '@mui/material'
import {
  Close,
  Email,
  Phone,
  Language,
  Business,
  Person,
  LocationOn,
  ContentCopy,
} from '@mui/icons-material'
import { motion } from 'framer-motion'

const UserDetailModal = ({ open, onClose, user, darkMode, onCopyEmail }) => {
  if (!user) return null

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
  }

  const handleCopyEmailClick = () => {
    onCopyEmail(user.email)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        style={{ width: '100%', maxWidth: '600px' }}
      >
        <Box
          sx={{
            bgcolor: darkMode
              ? 'rgba(15, 32, 39, 0.95)'
              : 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(30px)',
            borderRadius: 24,
            border: darkMode
              ? '1px solid rgba(255, 213, 79, 0.3)'
              : '1px solid rgba(255, 213, 79, 0.2)',
            boxShadow: darkMode
              ? '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(255, 213, 79, 0.2)'
              : '0 20px 60px rgba(0, 0, 0, 0.2), 0 0 40px rgba(255, 213, 79, 0.1)',
            p: 4,
            maxHeight: '90vh',
            overflow: 'auto',
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: 'linear-gradient(90deg, #FFD54F 0%, #FFEE58 50%, #03A9F4 100%)',
              borderRadius: '24px 24px 0 0',
            },
          }}
        >
          {/* Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Person
                sx={{
                  fontSize: 40,
                  color: '#FFD54F',
                  filter: darkMode ? 'drop-shadow(0 0 8px rgba(255, 213, 79, 0.6))' : 'none',
                }}
              />
              <Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    color: 'text.primary',
                    mb: 0.5,
                  }}
                >
                  {user.name}
                </Typography>
                <Chip
                  label={`@${user.username}`}
                  size="small"
                  sx={{
                    bgcolor: 'rgba(255, 213, 79, 0.2)',
                    color: '#FFD54F',
                    fontWeight: 500,
                    border: '1px solid rgba(255, 213, 79, 0.3)',
                  }}
                />
              </Box>
            </Box>
            <IconButton
              onClick={onClose}
              sx={{
                color: 'text.secondary',
                '&:hover': {
                  bgcolor: 'rgba(255, 213, 79, 0.1)',
                  color: '#FFD54F',
                },
              }}
            >
              <Close />
            </IconButton>
          </Box>

          <Divider sx={{ mb: 3, borderColor: 'divider' }} />

          {/* Contact Information */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, color: '#FFD54F', fontWeight: 600 }}>
              Contact Information
            </Typography>

            <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
              <Email sx={{ fontSize: 24, color: '#FFD54F' }} />
              <Typography variant="body1" sx={{ color: 'text.secondary', flex: 1 }}>
                {user.email}
              </Typography>
              <Tooltip title="Copy Email">
                <IconButton
                  onClick={handleCopyEmailClick}
                  sx={{
                    color: '#FFD54F',
                    '&:hover': {
                      bgcolor: 'rgba(255, 213, 79, 0.1)',
                    },
                  }}
                >
                  <ContentCopy />
                </IconButton>
              </Tooltip>
            </Box>

            <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
              <Phone sx={{ fontSize: 24, color: '#03A9F4' }} />
              <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                {user.phone}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Language sx={{ fontSize: 24, color: '#03A9F4' }} />
              <Typography
                variant="body1"
                component="a"
                href={`https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: '#03A9F4',
                  textDecoration: 'none',
                  '&:hover': {
                    textDecoration: 'underline',
                  },
                }}
              >
                {user.website}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ mb: 3, borderColor: 'divider' }} />

          {/* Company Information */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, color: '#FFD54F', fontWeight: 600 }}>
              Company
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
              <Business sx={{ fontSize: 24, color: '#FFD54F' }} />
              <Typography variant="body1" sx={{ color: 'text.primary', fontWeight: 600 }}>
                {user.company.name}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'text.secondary', ml: 6, mb: 1 }}>
              {user.company.catchPhrase}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', ml: 6, fontStyle: 'italic' }}>
              {user.company.bs}
            </Typography>
          </Box>

          <Divider sx={{ mb: 3, borderColor: 'divider' }} />

          {/* Address */}
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" sx={{ mb: 2, color: '#FFD54F', fontWeight: 600 }}>
              Address
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
              <LocationOn sx={{ fontSize: 24, color: '#03A9F4', mt: 0.5 }} />
              <Box>
                <Typography variant="body1" sx={{ color: 'text.secondary', mb: 0.5 }}>
                  {user.address.street}
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', mb: 0.5 }}>
                  {user.address.suite}
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', mb: 0.5 }}>
                  {user.address.city}, {user.address.zipcode}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {user.address.geo.lat}, {user.address.geo.lng}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Map Placeholder */}
          <Box
            sx={{
              mt: 3,
              borderRadius: 16,
              overflow: 'hidden',
              border: darkMode
                ? '1px solid rgba(255, 213, 79, 0.2)'
                : '1px solid rgba(255, 213, 79, 0.1)',
              height: '300px',
              bgcolor: darkMode ? 'rgba(0, 0, 0, 0.2)' : 'rgba(0, 0, 0, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: darkMode
                  ? 'radial-gradient(circle at center, rgba(255, 213, 79, 0.1) 0%, transparent 70%)'
                  : 'radial-gradient(circle at center, rgba(3, 169, 244, 0.1) 0%, transparent 70%)',
              },
            }}
          >
            <LocationOn
              sx={{
                fontSize: 64,
                color: '#FFD54F',
                filter: darkMode ? 'drop-shadow(0 0 12px rgba(255, 213, 79, 0.6))' : 'none',
                zIndex: 1,
                mb: 2,
              }}
            />
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                zIndex: 1,
                textAlign: 'center',
                px: 2,
              }}
            >
              Coordinates: {user.address.geo.lat}, {user.address.geo.lng}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                zIndex: 1,
                mt: 1,
                textAlign: 'center',
                px: 2,
              }}
            >
              (Map integration placeholder)
            </Typography>
          </Box>
        </Box>
      </motion.div>
    </Modal>
  )
}

export default UserDetailModal

