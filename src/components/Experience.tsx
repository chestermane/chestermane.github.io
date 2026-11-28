import { Text, Timeline } from '@mantine/core'
import '@mantine/core/styles.css'
import { GitBranchIcon } from '@phosphor-icons/react'
import '@xyflow/react/dist/style.css'
import experience from '../json/experience.json'

function Experience() {
  return (
    <Timeline active={experience.length - 1} bulletSize={24} lineWidth={2}>
      {experience.map(item => (
        <Timeline.Item
          bullet={<GitBranchIcon size={12} />}
          title={item.company}
          key={item.company}
        >
          <Text c="dimmed" size="sm">
            {item.title}
          </Text>
          <Text c="dimmed" size="sm">
            {item.startDate} - {item.endDate}
          </Text>
          <Text mt={4}>{item.highlights}</Text>
        </Timeline.Item>
      ))}
    </Timeline>
  )
}

export default Experience
