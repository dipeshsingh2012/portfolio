import { useState } from 'react'
import { 
  Box, 
  Typography, 
  Paper, 
  Stack, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import { Experience } from '../data/portfolioData'

interface ExperienceTimelineProps {
  experience: Experience[]
}

export default function ExperienceTimeline({ experience }: ExperienceTimelineProps) {
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null)

  return (
    <>
      <Stack spacing={2}>
        {experience.map((exp, index) => (
          <Box key={index} sx={{ position: 'relative', pl: 3, '&::before': {
            content: '""',
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '2px',
            bgcolor: 'primary.main',
            opacity: 0.3
          }}}>
            <Box sx={{
              position: 'absolute',
              left: -5,
              top: 6,
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: 'primary.main'
            }} />
            <Paper 
              variant="outlined" 
              onClick={() => exp.details && setSelectedExp(exp)}
              sx={{ 
                p: 2, 
                transition: '0.3s', 
                cursor: exp.details ? 'pointer' : 'default',
                '&:hover': exp.details ? { borderColor: 'primary.main', bgcolor: 'action.hover' } : {} 
              }}
            >
              <Box display="flex" justifyContent="space-between" alignItems="flex-start" flexWrap="wrap" gap={1}>
                <Box>
                  <Typography variant="h6" fontWeight={700} lineHeight={1.2}>
                    {exp.role}
                  </Typography>
                  <Typography variant="subtitle2" color="primary" fontWeight={600}>
                    {exp.company}
                  </Typography>
                </Box>
                <Typography variant="caption" color="text.secondary" fontWeight={500}>
                  {exp.period}
                </Typography>
              </Box>
              {exp.details && (
                <Button size="small" sx={{ mt: 1, p: 0, minWidth: 0, textTransform: 'none' }}>
                  View Details
                </Button>
              )}
            </Paper>
          </Box>
        ))}
      </Stack>

      <Dialog open={!!selectedExp} onClose={() => setSelectedExp(null)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ m: 0, p: 2, pr: 6 }}>
          <Typography variant="h6" fontWeight={700}>{selectedExp?.role}</Typography>
          <Typography variant="subtitle2" color="primary">{selectedExp?.company}</Typography>
          <IconButton onClick={() => setSelectedExp(null)} sx={{ position: 'absolute', right: 8, top: 8 }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ p: 2 }}>
          <List dense>
            {selectedExp?.details?.map((detail, i) => (
              <ListItem key={i} alignItems="flex-start" sx={{ px: 0 }}>
                <ListItemIcon sx={{ minWidth: 28, mt: 0.5 }}><ChevronRightIcon fontSize="small" color="primary" /></ListItemIcon>
                <ListItemText primary={detail} primaryTypographyProps={{ variant: 'body2' }} />
              </ListItem>
            ))}
          </List>
        </DialogContent>
      </Dialog>
    </>
  )
}