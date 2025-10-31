import React from 'react'
import { TextField, InputAdornment, Box, Select, MenuItem, FormControl, IconButton } from '@mui/material'
import { Search as SearchIcon, Sort, Clear } from '@mui/icons-material'

const SearchBar = ({ searchQuery, setSearchQuery, sortBy, setSortBy, darkMode }) => {
  const handleClear = () => {
    setSearchQuery('')
  }
  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'column', md: 'row' },
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '1rem', // 16px gap
        '& > *': {
          flex: { xs: '1 1 100%', sm: '1 1 100%', md: '1 1 auto' },
          minWidth: { xs: '100%', sm: '100%', md: '200px' },
          maxWidth: { xs: '100%', sm: '100%', md: 'none' },
        },
      }}
    >
      {/* Search Bar */}
      <Box
        sx={{
          flex: { xs: '1 1 100%', sm: '1 1 100%', md: '2 1 0%' },
          width: { xs: '100%', sm: '100%', md: 'auto' },
          minWidth: { xs: '100%', sm: '100%', md: '300px' },
        }}
      >
        <TextField
          fullWidth
          placeholder="Search by name, company, or username..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          variant="outlined"
          sx={{
            width: '100%',
            '& .MuiOutlinedInput-root': {
              borderRadius: 16,
              backgroundColor: darkMode 
                ? 'rgba(255, 255, 255, 0.1)' 
                : 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(20px)',
              border: darkMode
                ? '1px solid rgba(255, 213, 79, 0.3)'
                : '1px solid rgba(255, 213, 79, 0.2)',
              color: darkMode ? '#ffffff' : '#212121',
              transition: 'all 0.3s ease',
              boxShadow: darkMode
                ? '0 4px 20px rgba(0, 0, 0, 0.2)'
                : '0 4px 20px rgba(0, 0, 0, 0.1)',
              minHeight: '56px',
              '&:hover': {
                border: darkMode
                  ? '1px solid rgba(255, 213, 79, 0.5)'
                  : '1px solid rgba(255, 213, 79, 0.4)',
                boxShadow: darkMode
                  ? '0 6px 24px rgba(255, 213, 79, 0.3)'
                  : '0 6px 24px rgba(255, 213, 79, 0.2)',
              },
              '&.Mui-focused': {
                border: darkMode
                  ? '1px solid rgba(255, 213, 79, 0.8)'
                  : '1px solid rgba(255, 213, 79, 0.6)',
                boxShadow: darkMode
                  ? '0 8px 28px rgba(255, 213, 79, 0.4)'
                  : '0 8px 28px rgba(255, 213, 79, 0.3)',
              },
              '& input::placeholder': {
                color: darkMode ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.4)',
                opacity: 1,
              },
            },
            '& .MuiOutlinedInput-notchedOutline': {
              border: 'none',
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: '#FFD54F' }} />
              </InputAdornment>
            ),
            endAdornment: searchQuery && (
              <InputAdornment position="end">
                <IconButton
                  onClick={handleClear}
                  size="small"
                  sx={{
                    color: darkMode ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.4)',
                    '&:hover': {
                      color: '#FFD54F',
                      bgcolor: 'rgba(255, 213, 79, 0.1)',
                    },
                  }}
                >
                  <Clear fontSize="small" />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* Sort Dropdown */}
      <Box
        sx={{
          flex: { xs: '1 1 100%', sm: '1 1 100%', md: '1 1 0%' },
          width: { xs: '100%', sm: '100%', md: 'auto' },
          minWidth: { xs: '100%', sm: '100%', md: '220px' },
          maxWidth: { xs: '100%', sm: '100%', md: '300px' },
        }}
      >
        <FormControl fullWidth sx={{ width: '100%' }}>
          <Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            displayEmpty
            renderValue={(value) => {
              if (!value) {
                return (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Sort sx={{ color: '#FFD54F', fontSize: 20 }} />
                    <Box
                      component="span"
                      sx={{
                        color: darkMode ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.4)',
                      }}
                    >
                      Sort by
                    </Box>
                  </Box>
                )
              }
              return (
                <Box 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1, 
                    overflow: 'hidden',
                  }}
                >
                  <Sort sx={{ color: '#FFD54F', fontSize: 20, flexShrink: 0 }} />
                  <Box
                    component="span"
                    sx={{
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {value === 'name-asc' && 'Name (A-Z)'}
                    {value === 'name-desc' && 'Name (Z-A)'}
                    {value === 'company-asc' && 'Company Name'}
                  </Box>
                </Box>
              )
            }}
            sx={{
              borderRadius: 16,
              backgroundColor: darkMode 
                ? 'rgba(255, 255, 255, 0.1)' 
                : 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(20px)',
              border: darkMode
                ? '1px solid rgba(255, 213, 79, 0.3)'
                : '1px solid rgba(255, 213, 79, 0.2)',
              color: darkMode ? '#ffffff' : '#212121',
              boxShadow: darkMode
                ? '0 4px 20px rgba(0, 0, 0, 0.2)'
                : '0 4px 20px rgba(0, 0, 0, 0.1)',
              minHeight: '56px',
              '& .MuiSelect-select': {
                padding: '16.5px 14px',
                paddingRight: '40px !important',
                display: 'flex',
                alignItems: 'center',
              },
              '&:hover': {
                border: darkMode
                  ? '1px solid rgba(255, 213, 79, 0.6)'
                  : '1px solid rgba(255, 213, 79, 0.5)',
                boxShadow: darkMode
                  ? '0 6px 28px rgba(255, 213, 79, 0.4), 0 0 20px rgba(255, 213, 79, 0.2)'
                  : '0 6px 28px rgba(255, 213, 79, 0.3), 0 0 20px rgba(255, 213, 79, 0.15)',
                transform: 'translateY(-1px)',
              },
              '&.Mui-focused': {
                border: darkMode
                  ? '1px solid rgba(255, 213, 79, 0.8)'
                  : '1px solid rgba(255, 213, 79, 0.6)',
                boxShadow: darkMode
                  ? '0 8px 32px rgba(255, 213, 79, 0.5), 0 0 24px rgba(255, 213, 79, 0.3)'
                  : '0 8px 32px rgba(255, 213, 79, 0.4), 0 0 24px rgba(255, 213, 79, 0.2)',
              },
              '& .MuiOutlinedInput-notchedOutline': {
                border: 'none',
              },
              '& .MuiSelect-icon': {
                color: '#FFD54F',
                transition: 'transform 0.3s ease',
                right: '14px',
              },
              '&:hover .MuiSelect-icon': {
                transform: 'rotate(180deg)',
              },
            }}
            MenuProps={{
              PaperProps: {
                sx: {
                  bgcolor: darkMode 
                    ? 'rgba(15, 32, 39, 0.95)' 
                    : 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(20px)',
                  border: darkMode
                    ? '1px solid rgba(255, 213, 79, 0.3)'
                    : '1px solid rgba(255, 213, 79, 0.2)',
                  borderRadius: 12,
                  mt: 1,
                  boxShadow: darkMode
                    ? '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 213, 79, 0.2)'
                    : '0 8px 32px rgba(0, 0, 0, 0.15), 0 0 20px rgba(255, 213, 79, 0.1)',
                },
              },
            }}
          >
            <MenuItem value="name-asc">
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Sort sx={{ fontSize: 18, color: '#FFD54F' }} />
                Name (A-Z)
              </Box>
            </MenuItem>
            <MenuItem value="name-desc">
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Sort sx={{ fontSize: 18, color: '#FFD54F' }} />
                Name (Z-A)
              </Box>
            </MenuItem>
            <MenuItem value="company-asc">
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Sort sx={{ fontSize: 18, color: '#FFD54F' }} />
                Company Name
              </Box>
            </MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Box>
  )
}

export default SearchBar
