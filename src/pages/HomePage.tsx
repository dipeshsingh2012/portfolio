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
import ExperienceTimeline from '../components/ExperienceTimeline'

export default function HomePage() {
  const { personal, projects, skills, experience } = portfolioData
  const featured = projects.filter(p => p.featured)

  return (
    <>
      {/* Hero */}
      <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.paper' }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          {personal.avatarUrl && (
            <Avatar
              src={personal.avatarUrl}
              alt={personal.name}
              sx={{ width: 100, height: 100, mx: 'auto', mb: 2 }}
            />
          )}
          <Typography variant="h3" fontWeight={700} gutterBottom>
            {personal.name}
          </Typography>
          <Typography variant="h6" color="text.secondary" mb={3}>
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
      <Container maxWidth="md" sx={{ py: 5 }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          About
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Typography variant="body1" fontSize={18} color="text.secondary">
          {personal.bio}
        </Typography>
      </Container>

      {/* Experience */}
      <Container maxWidth="md" sx={{ py: 5 }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Professional Experience
        </Typography>
        <Divider sx={{ mb: 3 }} />
        <ExperienceTimeline experience={experience} />
      </Container>

      {/* Skills */}
      <Box sx={{ bgcolor: 'background.paper', py: 5 }}>
        <Container maxWidth="md">
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Skills
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Grid container spacing={2}>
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
        <Container maxWidth="md" sx={{ py: 5 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
            <Typography variant="h5" fontWeight={700}>
              Featured Projects
            </Typography>
            <Button component={Link} to="/projects" size="small" endIcon={<ArrowForwardIcon />}>
              All Projects
            </Button>
          </Box>
          <Divider sx={{ mb: 2 }} />
          <Grid container spacing={2} justifyContent="center">
            {featured.map(p => (
              <Grid item xs={12} sm={featured.length === 1 ? 12 : 6} md={featured.length >= 3 ? 4 : 6} key={p.id}>
                <ProjectCard project={p} />
              </Grid>
            ))}
          </Grid>
        </Container>
      )}
    </>
  )
}
