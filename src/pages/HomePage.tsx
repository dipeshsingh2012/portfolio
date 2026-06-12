import { Link } from 'react-router-dom'
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  Chip,
  Avatar,
  Divider,
} from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { portfolioData } from '../data/portfolioData'
import ProjectCard from '../components/ProjectCard'

export default function HomePage() {
  const { personal, projects, skills } = portfolioData
  const featured = projects.filter(p => p.featured)

  return (
    <>
      {/* Hero */}
      <Box sx={{ py: { xs: 8, md: 14 }, background: 'linear-gradient(135deg, primary.main, secondary.main)' }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          {personal.avatarUrl && (
            <Avatar
              src={personal.avatarUrl}
              alt={personal.name}
              sx={{ width: 120, height: 120, mx: 'auto', mb: 3 }}
            />
          )}
          <Typography variant="h2" fontWeight={700} gutterBottom>
            {personal.name}
          </Typography>
          <Typography variant="h5" color="text.secondary" mb={4}>
            {personal.tagline}
          </Typography>
          <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
            <Button variant="contained" size="large" component={Link} to="/projects" endIcon={<ArrowForwardIcon />}>
              View Projects
            </Button>
            <Button variant="outlined" size="large" component={Link} to="/contact">
              Get In Touch
            </Button>
            {personal.resumeUrl && (
              <Button variant="text" size="large" href={personal.resumeUrl} target="_blank" rel="noopener noreferrer">
                Resume
              </Button>
            )}
          </Box>
        </Container>
      </Box>

      {/* About */}
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          About
        </Typography>
        <Divider sx={{ mb: 3 }} />
        <Typography variant="body1" fontSize={18} color="text.secondary">
          {personal.bio}
        </Typography>
      </Container>

      {/* Skills */}
      <Box sx={{ bgcolor: 'background.paper', py: 8 }}>
        <Container maxWidth="md">
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Skills
          </Typography>
          <Divider sx={{ mb: 3 }} />
          <Grid container spacing={3}>
            {skills.map(cat => (
              <Grid item xs={12} sm={6} key={cat.category}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="subtitle1" fontWeight={600} mb={1}>
                    {cat.category}
                  </Typography>
                  <Box display="flex" flexWrap="wrap" gap={0.5}>
                    {cat.skills.map(skill => (
                      <Chip key={skill} label={skill} size="small" />
                    ))}
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Featured Projects */}
      {featured.length > 0 && (
        <Container maxWidth="lg" sx={{ py: 8 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
            <Typography variant="h4" fontWeight={700}>
              Featured Projects
            </Typography>
            <Button component={Link} to="/projects" endIcon={<ArrowForwardIcon />}>
              All Projects
            </Button>
          </Box>
          <Divider sx={{ mb: 3 }} />
          <Grid container spacing={3}>
            {featured.map(p => (
              <Grid item xs={12} sm={6} md={4} key={p.id}>
                <ProjectCard project={p} />
              </Grid>
            ))}
          </Grid>
        </Container>
      )}
    </>
  )
}
