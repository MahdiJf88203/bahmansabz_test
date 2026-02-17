import { Box } from '@chakra-ui/react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

export function DashboardLayout() {
  return (
    <Box className="min-h-full bg-[radial-gradient(900px_circle_at_20%_0%,rgba(79,142,247,0.14),transparent_40%),radial-gradient(700px_circle_at_80%_20%,rgba(139,92,246,0.12),transparent_35%)]">
      <Box className="mx-auto grid min-h-full grid-cols-1 md:grid-cols-[280px_1fr]">
        <Box className="hidden md:block">
          <Sidebar />
        </Box>
        <Box className="min-h-full">
          <Topbar />
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}

export default DashboardLayout


