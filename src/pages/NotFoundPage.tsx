import { Link } from 'react-router-dom'
import { Container, Typography, Button, Box } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'

export default function NotFoundPage() {
  return (
    <Container maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
      <Typography variant="h1" fontWeight={700} color="text.secondary">
        404
      </Typography>
      <Typography variant="h5" gutterBottom>
        Page not found
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        The page you're looking for doesn't exist.
      </Typography>
      <Box>
        <Button variant="contained" component={Link} to="/" startIcon={<HomeIcon />}>
          Back to Home
        </Button>
      </Box>
    </Container>
  )
}
