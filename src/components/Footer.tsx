import { Box, Typography, IconButton, Tooltip } from '@mui/material'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import EmailIcon from '@mui/icons-material/Email'
import { portfolioData } from '../data/portfolioData'

const iconMap: Record<string, React.ReactNode> = {
  github: <GitHubIcon />,
  linkedin: <LinkedInIcon />,
  email: <EmailIcon />,
}

export default function Footer() {
  const { socials, name } = portfolioData.personal

  return (
    <Box
      component="footer"
      sx={{ py: 3, textAlign: 'center', borderTop: 1, borderColor: 'divider' }}
    >
      <Box mb={1}>
        {socials.map(s => (
          <Tooltip key={s.platform} title={s.label}>
            <IconButton
              component="a"
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
            >
              {iconMap[s.platform] ?? <EmailIcon />}
            </IconButton>
          </Tooltip>
        ))}
      </Box>
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} {name}
      </Typography>
    </Box>
  )
}
