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
import CodeIcon from '@mui/icons-material/Code'
import StarOutlineIcon from '@mui/icons-material/StarOutline'
import { portfolioData } from '../data/portfolioData'
import ProjectCard from '../components/ProjectCard'
import ExperienceTimeline from '../components/ExperienceTimeline'

export default function HomePage() {
  const { personal, projects, skills, experience, oss } = portfolioData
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

      {/* Featured Projects (Professional) */}
      {featured.length > 0 && (
        <Container maxWidth="md" sx={{ py: 5 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
            <Typography variant="h5" fontWeight={700}>
              Professional Projects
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

      {/* Technical Profile: Skills & Open Source Side-by-Side */}
      <Box sx={{ bgcolor: 'background.paper', py: 6, borderTop: 1, borderColor: 'divider' }}>
        <Container maxWidth="md">
          <Grid container spacing={4}>
            {/* Skills Column */}
            <Grid item xs={12} md={7}>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                Technical Stack
              </Typography>
              <Divider sx={{ mb: 2.5 }} />
              <Grid container spacing={1.5}>
                {skills.map(cat => (
                  <Grid item xs={12} sm={6} key={cat.category}>
                    <Paper variant="outlined" sx={{ p: 1.5, height: '100%' }}>
                      <Typography variant="subtitle2" fontWeight={700} mb={1} color="primary">
                        {cat.category}
                      </Typography>
                      <Box display="flex" flexWrap="wrap" gap={0.5}>
                        {cat.skills.map(skill => (
                          <Chip key={skill} label={skill} size="small" sx={{ fontSize: '0.7rem' }} />
                        ))}
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Grid>

            {/* OSS Column */}
            <Grid item xs={12} md={5}>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                Open Source
              </Typography>
              <Divider sx={{ mb: 2.5 }} />
              <Grid container spacing={1.5}>
                {oss && oss.slice(0, 5).map((item) => (
                  <Grid item xs={12} key={item.id}>
                    <Paper 
                      variant="outlined" 
                      component="a" 
                      href={item.url}
                      target="_blank"
                      sx={{ 
                        p: 1.5, 
                        display: 'flex', 
                        gap: 1.5,
                        textDecoration: 'none',
                        transition: '0.2s',
                        '&:hover': { borderColor: 'primary.main', bgcolor: 'action.hover' }
                      }}
                    >
                      <CodeIcon fontSize="small" color="primary" sx={{ mt: 0.5 }} />
                      <Box sx={{ flexGrow: 1 }}>
                        <Box display="flex" alignItems="center" justifyContent="space-between" mb={0.5}>
                          <Typography variant="subtitle2" fontWeight={700} color="text.primary" sx={{ lineHeight: 1.2 }}>
                            {item.title}
                          </Typography>
                          {item.stars !== undefined && item.stars > 0 && (
                            <Box display="flex" alignItems="center" gap={0.25} sx={{ opacity: 0.6 }}>
                              <StarOutlineIcon sx={{ fontSize: 14 }} />
                              <Typography variant="caption">{item.stars}</Typography>
                            </Box>
                          )}
                        </Box>
                        <Typography 
                          variant="caption" 
                          color="text.secondary" 
                          sx={{ 
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            lineHeight: 1.3
                          }}
                        >
                          {item.description}
                        </Typography>
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  )
}
