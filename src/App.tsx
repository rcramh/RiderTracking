import { Badge, Box, Button, Flex, Heading, Stack, Text } from '@chakra-ui/react'

import { useColorMode } from '@/hooks/useColorMode'

/**
 * Application shell.
 *
 * The header and the main region are laid out here; feature panels (map, rider
 * sidebar, AI query box) mount into the main region in later steps.
 */
export function App() {
  const { colorMode, toggleColorMode } = useColorMode()

  return (
    <Flex direction="column" h="100%">
      <Flex
        as="header"
        align="center"
        justify="space-between"
        gap="4"
        px="6"
        py="4"
        bg="bg.panel"
        borderBottomWidth="1px"
      >
        <Stack gap="0.5">
          <Heading size="md">FleetPulse</Heading>
          <Text fontSize="sm" color="fg.muted">
            Real-time fleet tracking dashboard
          </Text>
        </Stack>
        <Button size="sm" variant="outline" onClick={toggleColorMode}>
          {colorMode === 'dark' ? 'Light mode' : 'Dark mode'}
        </Button>
      </Flex>

      <Box as="main" flex="1" p="6" overflow="auto">
        <Stack gap="4" maxW="lg">
          <Heading size="sm">Project scaffold ready</Heading>
          <Text color="fg.muted">
            Vite, React, TypeScript, and Chakra UI are wired up. The live map, rider sidebar, and AI
            query panel land in the following steps.
          </Text>
          <Flex gap="2" wrap="wrap">
            <Badge colorPalette="green">active</Badge>
            <Badge colorPalette="orange">idle</Badge>
            <Badge colorPalette="blue">delivered</Badge>
          </Flex>
        </Stack>
      </Box>
    </Flex>
  )
}
