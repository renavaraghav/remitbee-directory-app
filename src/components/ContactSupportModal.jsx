import React from 'react'
import {
  Modal,
  Box,
  Typography,
  IconButton,
  Button,
  TextField,
  Divider,
} from '@mui/material'
import { Close, Email, Phone, Support } from '@mui/icons-material'
import { motion } from 'framer-motion'

const ContactSupportModal = ({ open, onClose, darkMode }) => {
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
        style={{ width: '100%', maxWidth: '500px' }}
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
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Support
                sx={{
                  fontSize: 40,
                  color: '#FFD54F',
                  filter: darkMode ? 'drop-shadow(0 0 8px rgba(255, 213, 79, 0.6))' : 'none',
                }}
              />
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: 'text.primary',
                }}
              >
                Contact Support
              </Typography>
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

          <Box sx={{ mb: 3 }}>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 2 }}>
              Need help? Reach out to our support team:
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Email sx={{ fontSize: 24, color: '#FFD54F' }} />
                <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                  support@remitbee.com
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Phone sx={{ fontSize: 24, color: '#03A9F4' }} />
                <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                  +1 (555) 123-4567
                </Typography>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ mb: 3, borderColor: 'divider' }} />

          <Box>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
              Or send us a message:
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={4}
              placeholder="Your message..."
              variant="outlined"
              sx={{
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 12,
                  bgcolor: darkMode
                    ? 'rgba(255, 255, 255, 0.05)'
                    : 'rgba(0, 0, 0, 0.02)',
                  '&:hover': {
                    borderColor: '#FFD54F',
                  },
                },
              }}
            />
            <Button
              fullWidth
              variant="contained"
              onClick={onClose}
              sx={{
                bgcolor: '#FFD54F',
                color: '#000',
                fontWeight: 600,
                borderRadius: 12,
                py: 1.5,
                '&:hover': {
                  bgcolor: '#FFEE58',
                  boxShadow: '0 4px 20px rgba(255, 213, 79, 0.4)',
                },
              }}
            >
              Send Message
            </Button>
          </Box>
        </Box>
      </motion.div>
    </Modal>
  )
}

export default ContactSupportModal

