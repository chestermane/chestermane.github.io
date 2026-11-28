import {
  Badge,
  Card,
  Center,
  Group,
  Progress,
  Stack,
  Text,
  Title
} from '@mantine/core'

function UnderConstruction() {
  return (
    <Center mih="100svh" px="md">
      <Card
        withBorder
        radius="xl"
        shadow="md"
        p={{ base: 'xl', sm: 50 }}
        maw={560}
        w="100%"
      >
        <Stack align="center" ta="center" gap="lg">
          <Text fz={72} aria-label="Hard hat" role="img">
            🧑‍💻
          </Text>

          <Badge variant="light" size="lg" radius="xl">
            Building something lovely
          </Badge>

          <Stack gap={8}>
            <Title order={1}>Pardon our dust!</Title>
            <Text c="dimmed" maw={420}>
              This page is getting a few finishing touches. Please check back
              soon.
            </Text>
          </Stack>

          <Progress
            value={72}
            animated
            color="violet"
            size="lg"
            radius="xl"
            w="100%"
            aria-label="Construction progress"
          />

          <Group gap="xs">
            <Text fz="xl">🪵</Text>
            <Text fz="xl">🔨</Text>
            <Text fz="xl">✨</Text>
          </Group>
        </Stack>
      </Card>
    </Center>
  )
}

export default UnderConstruction
