import React, { useState, useEffect } from 'react'
import { Box, Typography, IconButton, Fab, Tooltip } from '@mui/material'
import { KeyboardArrowUp, Support, Refresh } from '@mui/icons-material'
import { motion, AnimatePresence } from 'framer-motion'
import ContactSupportModal from './ContactSupportModal'

const Footer = ({ userCount, darkMode, onRefresh, isRefreshing }) => {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [openSupport, setOpenSupport] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Box
        component="footer"
        sx={{
          position: 'sticky',
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: darkMode
            ? 'rgba(15, 32, 39, 0.95)'
            : 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderTop: darkMode
            ? '1px solid rgba(255, 213, 79, 0.2)'
            : '1px solid rgba(255, 213, 79, 0.1)',
          py: 2,
          px: 3,
          mt: 4,
          zIndex: 1000,
          boxShadow: darkMode
            ? '0 -4px 20px rgba(0, 0, 0, 0.3)'
            : '0 -4px 20px rgba(0, 0, 0, 0.1)',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
            maxWidth: '1200px',
            mx: 'auto',
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
              fontWeight: 500,
            }}
          >
            {userCount} {userCount === 1 ? 'user' : 'users'} found
          </Typography>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Tooltip title="Refresh Data">
              <IconButton
                onClick={onRefresh}
                disabled={isRefreshing}
                sx={{
                  color: '#FFD54F',
                  bgcolor: darkMode
                    ? 'rgba(255, 213, 79, 0.1)'
                    : 'rgba(255, 213, 79, 0.1)',
                  '&:hover': {
                    bgcolor: darkMode
                      ? 'rgba(255, 213, 79, 0.2)'
                      : 'rgba(255, 213, 79, 0.2)',
                  },
                }}
              >
                <motion.div
                  animate={isRefreshing ? { rotate: 360 } : {}}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Refresh />
                </motion.div>
              </IconButton>
            </Tooltip>

            <Tooltip title="Contact Support">
              <IconButton
                onClick={() => setOpenSupport(true)}
                sx={{
                  color: '#03A9F4',
                  bgcolor: darkMode
                    ? 'rgba(3, 169, 244, 0.1)'
                    : 'rgba(3, 169, 244, 0.1)',
                  '&:hover': {
                    bgcolor: darkMode
                      ? 'rgba(3, 169, 244, 0.2)'
                      : 'rgba(3, 169, 244, 0.2)',
                  },
                }}
              >
                <Support />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Box>

      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            style={{
              position: 'fixed',
              bottom: 100,
              right: 24,
              zIndex: 1001,
            }}
          >
            <Tooltip title="Scroll to Top">
              <Fab
                size="small"
                onClick={scrollToTop}
                sx={{
                  bgcolor: '#FFD54F',
                  color: '#000',
                  boxShadow: '0 4px 20px rgba(255, 213, 79, 0.4)',
                  '&:hover': {
                    bgcolor: '#FFEE58',
                    boxShadow: '0 6px 24px rgba(255, 213, 79, 0.6)',
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                <KeyboardArrowUp />
              </Fab>
            </Tooltip>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactSupportModal
        open={openSupport}
        onClose={() => setOpenSupport(false)}
        darkMode={darkMode}
      />
    </>
  )
}

export default Footer

