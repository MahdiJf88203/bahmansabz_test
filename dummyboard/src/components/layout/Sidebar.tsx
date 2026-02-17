import { Box, Flex, Text } from '@chakra-ui/react'
import { NavLink } from 'react-router-dom'
import { ROUTES } from '../../utils/constants'

interface SidebarProps {
  onNavigate?: () => void
}

function NavItemIcon({ children }: { children: React.ReactNode }) {
  return (
    <Box
      className="grid size-9 place-items-center rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary text-text-primary"
      aria-hidden="true"
    >
      {children}
    </Box>
  )
}

export const Sidebar = ({ onNavigate }: SidebarProps) => {
  return (
    <Box
      as="aside"
      className="h-full w-full border-r border-[rgba(255,255,255,0.06)] bg-bg-secondary"
    >
      <Box className="px-5 py-5">
        <Text className="font-heading text-lg font-semibold text-text-primary">DummyBoard</Text>
        <Text className="mt-1 text-sm text-text-secondary">DummyJSON Analytics</Text>
      </Box>

      <Box className="px-3 pb-5">
        <Text className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
          Navigation
        </Text>

        <Flex direction="column" gap="6px">
          <NavLink
            to={ROUTES.dashboard}
            end
            onClick={onNavigate}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 rounded-xl px-3 py-2 transition duration-200 ease-soft',
                isActive
                  ? 'bg-[rgba(79,142,247,0.12)] text-text-primary'
                  : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary',
              ].join(' ')
            }
          >
            <NavItemIcon>🏠</NavItemIcon>
            <Text className="text-sm font-medium">Dashboard</Text>
          </NavLink>

          <NavLink
            to={ROUTES.products}
            onClick={onNavigate}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 rounded-xl px-3 py-2 transition duration-200 ease-soft',
                isActive
                  ? 'bg-[rgba(79,142,247,0.12)] text-text-primary'
                  : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary',
              ].join(' ')
            }
          >
            <NavItemIcon>📦</NavItemIcon>
            <Text className="text-sm font-medium">Products</Text>
          </NavLink>

          <NavLink
            to={ROUTES.users}
            onClick={onNavigate}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 rounded-xl px-3 py-2 transition duration-200 ease-soft',
                isActive
                  ? 'bg-[rgba(79,142,247,0.12)] text-text-primary'
                  : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary',
              ].join(' ')
            }
          >
            <NavItemIcon>👥</NavItemIcon>
            <Text className="text-sm font-medium">Users</Text>
          </NavLink>

          <NavLink
            to={ROUTES.posts}
            onClick={onNavigate}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 rounded-xl px-3 py-2 transition duration-200 ease-soft',
                isActive
                  ? 'bg-[rgba(79,142,247,0.12)] text-text-primary'
                  : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary',
              ].join(' ')
            }
          >
            <NavItemIcon>📝</NavItemIcon>
            <Text className="text-sm font-medium">Posts</Text>
          </NavLink>

          <NavLink
            to={ROUTES.todos}
            onClick={onNavigate}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 rounded-xl px-3 py-2 transition duration-200 ease-soft',
                isActive
                  ? 'bg-[rgba(79,142,247,0.12)] text-text-primary'
                  : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary',
              ].join(' ')
            }
          >
            <NavItemIcon>✅</NavItemIcon>
            <Text className="text-sm font-medium">Todos</Text>
          </NavLink>
        </Flex>
      </Box>
    </Box>
  )
}

export default Sidebar


