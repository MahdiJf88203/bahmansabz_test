import {
  Box,
  Button,
  Flex,
  IconButton,
  Text,
  useDisclosure,
} from '@chakra-ui/react'
import { Avatar, Drawer } from '@chakra-ui/react'
import { Sidebar } from './Sidebar'
import { useAuthStore } from '../../store/authStore'

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Topbar() {
  const { open, onOpen, onClose, setOpen } = useDisclosure()
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)

  return (
    <Flex
      as="header"
      className="sticky top-0 z-20 w-full border-b border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] backdrop-blur"
      align="center"
      justify="space-between"
      px={{ base: 4, md: 6 }}
      py={{ base: 3, md: 3 }}
    >
      <Flex align="center" gap="10px">
        <IconButton
          aria-label="Open menu"
          variant="ghost"
          onClick={onOpen}
          className="md:hidden"
        >
          <MenuIcon />
        </IconButton>
        <Box className="hidden md:block">
          <Text className="font-heading text-sm font-semibold text-text-primary">
            DummyBoard
          </Text>
          <Text className="text-xs text-text-secondary">Admin Dashboard</Text>
        </Box>
      </Flex>

      <Flex align="center" gap="12px">
        <Flex align="center" gap="10px" className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary px-3 py-2">
          <Avatar.Root size="sm">
            <Avatar.Fallback name={user ? `${user.firstName} ${user.lastName}` : 'Guest'} />
            <Avatar.Image src={user?.image ?? undefined} />
          </Avatar.Root>
          <Box className="hidden sm:block">
            <Text className="text-sm font-medium text-text-primary">
              {user ? `${user.firstName} ${user.lastName}` : 'Guest'}
            </Text>
            <Text className="text-xs text-text-secondary">@{user?.username ?? 'anonymous'}</Text>
          </Box>
        </Flex>

        <Button size="sm" variant="outline" onClick={logout} className="border-[rgba(255,255,255,0.12)]">
          Logout
        </Button>
      </Flex>

      <Drawer.Root
        open={open}
        onOpenChange={(details) => {
          setOpen(details.open)
          if (!details.open) onClose()
        }}
        placement="start"
      >
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content className="bg-bg-secondary text-text-primary">
            <Drawer.Header className="border-b border-[rgba(255,255,255,0.06)]">
              <Drawer.Title>DummyBoard</Drawer.Title>
            </Drawer.Header>
            <Drawer.Body className="p-0">
              <Sidebar
                onNavigate={() => {
                  setOpen(false)
                  onClose()
                }}
              />
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>
    </Flex>
  )
}

export default Topbar


