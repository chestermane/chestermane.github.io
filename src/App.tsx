import { createTheme, MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css'
import './App.css'
import Container from './components/Container'

const theme = createTheme({
  primaryColor: 'violet',
  fontFamily: 'var(--sans)',
  headings: { fontFamily: 'var(--heading)' },
  defaultRadius: 'md'
})

function App() {
  return (
    <MantineProvider theme={theme} defaultColorScheme="auto">
      <Container />
    </MantineProvider>
  )
}

export default App
