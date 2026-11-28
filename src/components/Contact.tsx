import {
  Button,
  Container,
  Stack,
  TextInput,
  Textarea,
  Title
} from '@mantine/core'
import { useState, type FormEvent } from 'react'

function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    const mailto = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
  }

  return (
    <Container size="sm" py="xl" w="100%">
      <Title order={2} ta="center" mb="lg">
        Contact
      </Title>

      <form onSubmit={handleSubmit}>
        <Stack>
          <TextInput
            label="Name"
            placeholder="Your name"
            value={name}
            onChange={event => setName(event.currentTarget.value)}
            required
          />
          <TextInput
            type="email"
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChange={event => setEmail(event.currentTarget.value)}
            required
          />
          <TextInput
            label="Subject"
            placeholder="What would you like to discuss?"
            value={subject}
            onChange={event => setSubject(event.currentTarget.value)}
            required
          />
          <Textarea
            label="Message"
            placeholder="Write your message..."
            autosize
            minRows={5}
            maxRows={12}
            value={message}
            onChange={event => setMessage(event.currentTarget.value)}
            required
          />
          <Button type="submit">Send message</Button>
        </Stack>
      </form>
    </Container>
  )
}

export default Contact
