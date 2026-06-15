import { useState, useMemo } from 'react'
import { Container, Typography, Grid, Box, Chip, Divider } from '@mui/material'
import { portfolioData } from '../data/portfolioData'
import ProjectCard from '../components/ProjectCard'

function filterProjects(projects: typeof portfolioData.projects, tag: string | null) {
  if (!tag) return projects
  return projects.filter(p => p.tags.some(t => t.toLowerCase() === tag.toLowerCase()))
}

export default function ProjectsPage() {
  const { projects } = portfolioData
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const allTags = useMemo(() => [...new Set(projects.flatMap(p => p.tags))], [projects])
  const filtered = filterProjects(projects, activeTag)

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" fontWeight={700} gutterBottom>
        Projects
      </Typography>
      <Divider sx={{ mb: 3 }} />

      {/* Tag filter */}
      <Box display="flex" flexWrap="wrap" gap={1} mb={4}>
        <Chip
          label="All"
          onClick={() => setActiveTag(null)}
          color={activeTag === null ? 'primary' : 'default'}
          variant={activeTag === null ? 'filled' : 'outlined'}
        />
        {allTags.map(tag => (
          <Chip
            key={tag}
            label={tag}
            onClick={() => setActiveTag(tag === activeTag ? null : tag)}
            color={activeTag === tag ? 'primary' : 'default'}
            variant={activeTag === tag ? 'filled' : 'outlined'}
          />
        ))}
      </Box>

      <Grid container spacing={3}>
        {filtered.map(p => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <ProjectCard project={p} />
          </Grid>
        ))}
        {filtered.length === 0 && (
          <Grid item xs={12}>
            <Typography color="text.secondary">No projects match this filter.</Typography>
          </Grid>
        )}
      </Grid>
    </Container>
  )
}
