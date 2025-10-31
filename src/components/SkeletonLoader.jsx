import React from 'react'
import { Box, Skeleton } from '@mui/material'
import { motion } from 'framer-motion'

const SkeletonLoader = ({ darkMode }) => {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)',
          lg: 'repeat(4, 1fr)',
        },
        gap: 3,
        width: '100%',
      }}
    >
      {[...Array(8)].map((_, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Skeleton
            variant="rectangular"
            height={320}
            sx={{
              borderRadius: 4,
              bgcolor: darkMode
                ? 'rgba(255, 255, 255, 0.05)'
                : 'rgba(0, 0, 0, 0.05)',
              border: darkMode
                ? '1px solid rgba(255, 213, 79, 0.1)'
                : '1px solid rgba(255, 213, 79, 0.05)',
            }}
          />
        </motion.div>
      ))}
    </Box>
  )
}

export default SkeletonLoader

