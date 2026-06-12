import { useState } from 'react'
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  Divider,
  CircularProgress,
} from '@mui/material'
import SendIcon from '@mui/icons-material/Send'

interface Fields {
  name: string
  email: string
  message: string
}

type Status = 'idle' | 'submitting' | 'success' | 'error'

function validateForm(fields: Fields): { isValid: boolean; errors: Partial<Fields> } {
  const errors: Partial<Fields> = {}
  if (!fields.name.trim()) errors.name = 'Name is required'
  if (!fields.email.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address'
  }
  if (!fields.message.trim()) {
    errors.message = 'Message is required'
  } else if (fields.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters'
  }
  return { isValid: Object.keys(errors).length === 0, errors }
}

export default function ContactPage() {
  const [fields, setFields] = useState<Fields>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Partial<Fields>>({})
  const [status, setStatus] = useState<Status>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors(prev => ({ ...prev, [e.target.name]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const { isValid, errors: validationErrors } = validateForm(fields)
    if (!isValid) {
      setErrors(validationErrors)
      return
    }
    setStatus('submitting')
    try {
      // Replace with your Formspree endpoint or EmailJS call
      const res = await fetch('https://formspree.io/f/your-form-id', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields),
      })
      if (!res.ok) throw new Error('Submission failed')
      setStatus('success')
      setFields({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Typography variant="h3" fontWeight={700} gutterBottom>
        Contact
      </Typography>
      <Divider sx={{ mb: 3 }} />
      <Typography variant="body1" color="text.secondary" mb={4}>
        Have a question or want to work together? Fill out the form below.
      </Typography>

      {status === 'success' && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Message sent! I'll get back to you soon.
        </Alert>
      )}
      {status === 'error' && (
        <Alert severity="error" sx={{ mb: 3 }}>
          Something went wrong. Please try again.
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit} noValidate display="flex" flexDirection="column" gap={3}>
        <TextField
          label="Name"
          name="name"
          value={fields.name}
          onChange={handleChange}
          error={!!errors.name}
          helperText={errors.name}
          required
          fullWidth
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          value={fields.email}
          onChange={handleChange}
          error={!!errors.email}
          helperText={errors.email}
          required
          fullWidth
        />
        <TextField
          label="Message"
          name="message"
          value={fields.message}
          onChange={handleChange}
          error={!!errors.message}
          helperText={errors.message}
          required
          fullWidth
          multiline
          rows={5}
        />
        <Button
          type="submit"
          variant="contained"
          size="large"
          endIcon={status === 'submitting' ? <CircularProgress size={18} color="inherit" /> : <SendIcon />}
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? 'Sending…' : 'Send Message'}
        </Button>
      </Box>
    </Container>
  )
}
