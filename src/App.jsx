import React, { useState, useEffect } from 'react'
import { ThemeProvider, createTheme, CssBaseline, Container, Typography, Box, Grid, IconButton, Snackbar, Alert, AppBar, Toolbar } from '@mui/material'
import { Brightness4, Brightness7, Refresh } from '@mui/icons-material'
import { motion } from 'framer-motion'
import SearchBar from './components/SearchBar'
import UserCard from './components/UserCard'
import Loader from './components/Loader'
import SkeletonLoader from './components/SkeletonLoader'
import Footer from './components/Footer'

const API_URL = 'https://jsonplaceholder.typicode.com/users'

function App() {
  // Load from localStorage or use defaults
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState(() => {
    return localStorage.getItem('remitbee_sortBy') || 'name-asc'
  })
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('remitbee_darkMode')
    return saved ? saved === 'true' : true
  })
  const [snackbar, setSnackbar] = useState({ open: false, message: '' })
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Save to localStorage when sortBy or darkMode changes
  useEffect(() => {
    localStorage.setItem('remitbee_sortBy', sortBy)
  }, [sortBy])

  useEffect(() => {
    localStorage.setItem('remitbee_darkMode', darkMode.toString())
  }, [darkMode])

  // Fetch users from API
  const fetchUsers = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch(API_URL)
      if (!response.ok) {
        throw new Error('Failed to fetch users')
      }
      const data = await response.json()
      setUsers(data)
      setFilteredUsers(data)
    } catch (error) {
      console.error('Error fetching users:', error)
      setError('Failed to load users. Please try again later.')
      setSnackbar({ open: true, message: 'Error loading users. Please refresh.' })
    } finally {
      setLoading(false)
      setIsRefreshing(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  // Enhanced filtering: name, company, username
  useEffect(() => {
    let filtered = users

    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase()
      filtered = users.filter(user =>
        user.name.toLowerCase().includes(query) ||
        user.company.name.toLowerCase().includes(query) ||
        user.username.toLowerCase().includes(query)
      )
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return a.name.localeCompare(b.name)
        case 'name-desc':
          return b.name.localeCompare(a.name)
        case 'company-asc':
          return a.company.name.localeCompare(b.company.name)
        default:
          return 0
      }
    })

    setFilteredUsers(sorted)
  }, [searchQuery, sortBy, users])

  const handleCopyEmail = (email) => {
    navigator.clipboard.writeText(email)
    setSnackbar({ open: true, message: `Email copied: ${email}` })
  }

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false })
  }

  const handleRefresh = () => {
    setIsRefreshing(true)
    fetchUsers()
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // MUI Theme with glassmorphism and vibrant colors
  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#FFD54F', // RemitBee yellow
      },
      secondary: {
        main: '#03A9F4', // Sky blue
      },
      background: {
        default: darkMode 
          ? '#0f2027' 
          : '#f5f5f5',
        paper: darkMode 
          ? 'rgba(255, 255, 255, 0.1)' 
          : 'rgba(255, 255, 255, 0.9)',
      },
      text: {
        primary: darkMode ? '#ffffff' : '#212121',
        secondary: darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.6)',
      },
    },
    typography: {
      fontFamily: "'Inter', 'Poppins', 'Roboto', sans-serif",
      h4: {
        fontWeight: 700,
      },
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 20,
            backdropFilter: 'blur(20px)',
            background: darkMode
              ? 'rgba(255, 255, 255, 0.1)'
              : 'rgba(255, 255, 255, 0.9)',
            border: darkMode
              ? '1px solid rgba(255, 213, 79, 0.3)'
              : '1px solid rgba(255, 213, 79, 0.2)',
            transition: 'all 0.3s ease-in-out',
            boxShadow: darkMode
              ? '0 8px 32px rgba(0, 0, 0, 0.3)'
              : '0 8px 32px rgba(0, 0, 0, 0.1)',
            '&:hover': {
              transform: 'translateY(-8px) scale(1.02)',
              boxShadow: darkMode
                ? '0 12px 40px rgba(255, 213, 79, 0.4), 0 0 20px rgba(255, 213, 79, 0.2)'
                : '0 12px 40px rgba(255, 213, 79, 0.3), 0 0 20px rgba(255, 213, 79, 0.15)',
              border: darkMode
                ? '1px solid rgba(255, 213, 79, 0.6)'
                : '1px solid rgba(255, 213, 79, 0.4)',
            },
          },
        },
      },
    },
  })

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          position: 'relative',
          background: darkMode
            ? 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)'
            : 'linear-gradient(135deg, #e3f2fd 0%, #f5f5f5 50%, #ffffff 100%)',
          backgroundAttachment: 'fixed',
          pb: 4,
          '&::before': {
            content: '""',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: darkMode
              ? 'radial-gradient(circle at 20% 50%, rgba(255, 213, 79, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(3, 169, 244, 0.1) 0%, transparent 50%)'
              : 'radial-gradient(circle at 20% 50%, rgba(255, 213, 79, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(3, 169, 244, 0.05) 0%, transparent 50%)',
            pointerEvents: 'none',
            zIndex: 0,
          },
        }}
      >
        {/* Floating Navbar */}
        <AppBar
          position="sticky"
          elevation={0}
          sx={{
            bgcolor: darkMode
              ? 'rgba(15, 32, 39, 0.8)'
              : 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(20px)',
            borderBottom: darkMode
              ? '1px solid rgba(255, 213, 79, 0.2)'
              : '1px solid rgba(255, 213, 79, 0.1)',
            boxShadow: darkMode
              ? '0 4px 20px rgba(0, 0, 0, 0.2)'
              : '0 4px 20px rgba(0, 0, 0, 0.1)',
            zIndex: 100,
          }}
        >
          <Toolbar sx={{ justifyContent: 'space-between', py: 1.5 }}>
            <Typography
              variant="h5"
              component="h1"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(135deg, #FFD54F 0%, #FFEE58 50%, #03A9F4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                flex: 1,
              }}
            >
              🐝 RemitBee User Directory
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton
                onClick={handleRefresh}
                disabled={isRefreshing}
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
                <motion.div
                  animate={isRefreshing ? { rotate: 360 } : {}}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Refresh />
                </motion.div>
              </IconButton>
              <IconButton
                onClick={toggleDarkMode}
                sx={{
                  color: '#FFD54F',
                  bgcolor: darkMode
                    ? 'rgba(255, 213, 79, 0.15)'
                    : 'rgba(255, 213, 79, 0.1)',
                  '&:hover': {
                    bgcolor: darkMode
                      ? 'rgba(255, 213, 79, 0.25)'
                      : 'rgba(255, 213, 79, 0.2)',
                    transform: 'rotate(180deg)',
                    transition: 'transform 0.5s ease',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                {darkMode ? <Brightness7 /> : <Brightness4 />}
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ pt: 4, position: 'relative', zIndex: 1, pb: 12 }}>
          {/* Search Bar with Sort */}
          <Box sx={{ mb: 4 }}>
            <SearchBar 
              searchQuery={searchQuery} 
              setSearchQuery={setSearchQuery}
              sortBy={sortBy}
              setSortBy={setSortBy}
              darkMode={darkMode}
            />
          </Box>

          {/* Error State */}
          {error && !loading && (
            <Box
              sx={{
                textAlign: 'center',
                py: 4,
                px: 2,
                mb: 4,
                borderRadius: 16,
                bgcolor: darkMode
                  ? 'rgba(244, 67, 54, 0.1)'
                  : 'rgba(244, 67, 54, 0.05)',
                border: '1px solid rgba(244, 67, 54, 0.3)',
              }}
            >
              <Typography variant="h6" sx={{ color: '#f44336', mb: 1 }}>
                Error Loading Users
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                {error}
              </Typography>
              <IconButton
                onClick={handleRefresh}
                sx={{
                  bgcolor: '#FFD54F',
                  color: '#000',
                  '&:hover': {
                    bgcolor: '#FFEE58',
                  },
                }}
              >
                <Refresh />
              </IconButton>
            </Box>
          )}

          {/* Loading State */}
          {loading ? (
            <SkeletonLoader darkMode={darkMode} />
          ) : (
            <>
              {/* Users Grid */}
              {filteredUsers.length > 0 ? (
                <Grid container spacing={3}>
                  {filteredUsers.map((user, index) => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={user.id}>
                      <UserCard 
                        user={user} 
                        index={index} 
                        darkMode={darkMode}
                        onCopyEmail={handleCopyEmail}
                      />
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Box
                  sx={{
                    textAlign: 'center',
                    py: 8,
                    px: 2,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      color: 'text.secondary',
                      fontWeight: 500,
                    }}
                  >
                    No users found
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      mt: 1,
                    }}
                  >
                    Try adjusting your search query
                  </Typography>
                </Box>
              )}
            </>
          )}
        </Container>
        
        {/* Footer */}
        {!loading && (
          <Footer
            userCount={filteredUsers.length}
            darkMode={darkMode}
            onRefresh={handleRefresh}
            isRefreshing={isRefreshing}
          />
        )}
        
        {/* Snackbar for notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity={snackbar.message.includes('Error') ? 'error' : 'success'}
            sx={{
              bgcolor: snackbar.message.includes('Error')
                ? (darkMode ? 'rgba(244, 67, 54, 0.9)' : '#f44336')
                : (darkMode ? 'rgba(255, 213, 79, 0.9)' : '#FFD54F'),
              color: '#000',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 4px 20px rgba(255, 213, 79, 0.4)',
            }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  )
}

export default App
