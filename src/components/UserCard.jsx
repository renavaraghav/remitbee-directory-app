import React, { useState } from 'react'
import { Card, CardContent, Typography, Box, Chip, IconButton, Tooltip } from '@mui/material'
import { Email, Phone, Language, Business, ContentCopy, Visibility } from '@mui/icons-material'
import { motion } from 'framer-motion'
import UserDetailModal from './UserDetailModal'

const UserCard = ({ user, index, darkMode, onCopyEmail }) => {
  const [openModal, setOpenModal] = useState(false)

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: index * 0.05,
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  }

  const handleCopyEmailClick = (e) => {
    e.stopPropagation()
    onCopyEmail(user.email)
  }

  const handleCardClick = () => {
    setOpenModal(true)
  }

  return (
    <>
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        style={{ height: '100%' }}
      >
        <Card
          onClick={handleCardClick}
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: 'linear-gradient(90deg, #FFD54F 0%, #FFEE58 50%, #03A9F4 100%)',
              opacity: 0,
              transition: 'opacity 0.3s ease',
            },
            '&:hover::before': {
              opacity: 1,
            },
          }}
        >
          <CardContent sx={{ p: 3, flexGrow: 1 }}>
            {/* Name with Avatar */}
            <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'rgba(255, 213, 79, 0.2)',
                  border: '2px solid rgba(255, 213, 79, 0.4)',
                  color: '#FFD54F',
                  fontWeight: 700,
                  fontSize: '1.2rem',
                  boxShadow: darkMode
                    ? '0 0 20px rgba(255, 213, 79, 0.3)'
                    : '0 0 15px rgba(255, 213, 79, 0.2)',
                  flexShrink: 0,
                }}
              >
                {user.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .substring(0, 2)
                  .toUpperCase()}
              </Box>
              <Typography
                variant="h6"
                component="h2"
                sx={{
                  fontWeight: 600,
                  color: 'text.primary',
                  flex: 1,
                }}
              >
                {user.name}
              </Typography>
              <Tooltip title="View Details">
                <IconButton
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleCardClick()
                  }}
                  sx={{
                    color: '#03A9F4',
                    '&:hover': {
                      bgcolor: 'rgba(3, 169, 244, 0.1)',
                    },
                  }}
                >
                  <Visibility fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>

            {/* Username */}
            <Box sx={{ mb: 2 }}>
              <Chip
                label={`@${user.username}`}
                size="small"
                sx={{
                  bgcolor: 'rgba(255, 213, 79, 0.2)',
                  color: '#FFD54F',
                  fontWeight: 500,
                  fontSize: '0.75rem',
                  border: '1px solid rgba(255, 213, 79, 0.3)',
                  backdropFilter: 'blur(10px)',
                }}
              />
            </Box>

            {/* Email */}
            <Box 
              sx={{ 
                mb: 1.5, 
                display: 'flex', 
                alignItems: 'center', 
                gap: 1,
                '&:hover': {
                  '& .copy-button': {
                    opacity: 1,
                  },
                },
              }}
            >
              <Email 
                sx={{ 
                  fontSize: 18, 
                  color: '#FFD54F',
                  filter: darkMode ? 'drop-shadow(0 0 3px rgba(255, 213, 79, 0.4))' : 'none',
                }} 
              />
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  wordBreak: 'break-word',
                  flex: 1,
                }}
              >
                {user.email}
              </Typography>
              <Tooltip title="Copy Email">
                <IconButton
                  size="small"
                  onClick={handleCopyEmailClick}
                  className="copy-button"
                  sx={{
                    opacity: 0,
                    transition: 'opacity 0.2s ease',
                    color: '#FFD54F',
                    '&:hover': {
                      bgcolor: 'rgba(255, 213, 79, 0.1)',
                    },
                  }}
                >
                  <ContentCopy fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>

            {/* Phone */}
            <Box sx={{ mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
              <Phone 
                sx={{ 
                  fontSize: 18, 
                  color: '#03A9F4',
                  filter: darkMode ? 'drop-shadow(0 0 3px rgba(3, 169, 244, 0.4))' : 'none',
                }} 
              />
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {user.phone}
              </Typography>
            </Box>

            {/* Website */}
            <Box sx={{ mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
              <Language 
                sx={{ 
                  fontSize: 18, 
                  color: '#03A9F4',
                  filter: darkMode ? 'drop-shadow(0 0 3px rgba(3, 169, 244, 0.4))' : 'none',
                }} 
              />
              <Typography
                variant="body2"
                sx={{
                  color: '#03A9F4',
                  textDecoration: 'none',
                  '&:hover': {
                    textDecoration: 'underline',
                  },
                }}
                component="a"
                href={`https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                {user.website}
              </Typography>
            </Box>

            {/* Company */}
            <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                <Business 
                  sx={{ 
                    fontSize: 18, 
                    color: '#FFD54F',
                    filter: darkMode ? 'drop-shadow(0 0 3px rgba(255, 213, 79, 0.4))' : 'none',
                  }} 
                />
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    color: 'text.primary',
                  }}
                >
                  {user.company.name}
                </Typography>
              </Box>
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  fontStyle: 'italic',
                  ml: 4,
                }}
              >
                {user.company.catchPhrase}
              </Typography>
            </Box>

            {/* Address Preview */}
            <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  display: 'block',
                }}
              >
                📍 {user.address.city}, {user.address.zipcode}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </motion.div>

      <UserDetailModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        user={user}
        darkMode={darkMode}
        onCopyEmail={onCopyEmail}
      />
    </>
  )
}

export default UserCard
