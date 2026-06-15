import {
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Typography,
  Chip,
  Button,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import GitHubIcon from '@mui/icons-material/GitHub'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import type { Project } from '../data/portfolioData'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }} elevation={2}>
      {project.imageUrl && (
        <CardMedia
          component="img"
          height="160"
          image={project.imageUrl}
          alt={project.title}
          loading="lazy"
        />
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" gutterBottom fontWeight={600}>
          {project.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={2}>
          {project.description}
        </Typography>

        {project.achievements && (
          <List dense sx={{ mb: 2, p: 0 }}>
            {project.achievements.map((achievement, i) => (
              <ListItem key={i} sx={{ px: 0, py: 0.25 }}>
                <ListItemIcon sx={{ minWidth: 28 }}>
                  <CheckCircleOutlineIcon sx={{ fontSize: 16, color: 'success.main' }} />
                </ListItemIcon>
                <ListItemText 
                  primary={achievement} 
                  primaryTypographyProps={{ variant: 'caption', fontWeight: 500 }} 
                />
              </ListItem>
            ))}
          </List>
        )}

        <Box display="flex" flexWrap="wrap" gap={0.5}>
          {project.tags.map(tag => (
            <Chip key={tag} label={tag} size="small" variant="outlined" />
          ))}
        </Box>
      </CardContent>
      <CardActions>
        {project.liveUrl && (
          <Button
            size="small"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<OpenInNewIcon />}
          >
            Live
          </Button>
        )}
        {project.repoUrl && (
          <Button
            size="small"
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<GitHubIcon />}
          >
            Repo
          </Button>
        )}
      </CardActions>
    </Card>
  )
}
