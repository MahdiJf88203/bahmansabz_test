import { Box, Button, Input, Text } from '@chakra-ui/react'
import { useMutation } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../../api/auth.api'
import { useAuthStore } from '../../store/authStore'
import { ROUTES } from '../../utils/constants'
import toaster from '../../utils/toaster'

export function LoginPage() {
  const navigate = useNavigate()
  const storeLogin = useAuthStore((s) => s.login)

  const [username, setUsername] = useState('emilys')
  const [password, setPassword] = useState('emilyspass')

  const isFormValid = useMemo(() => username.trim().length > 0 && password.trim().length > 0, [username, password])

  const mutation = useMutation({
    mutationFn: () => login({ username, password, expiresInMins: 30 }),
    onSuccess: (data) => {
      storeLogin({ user: data, token: data.token })
      toaster.create({ type: 'success', title: 'Welcome back', description: `Signed in as @${data.username}` })
      navigate(ROUTES.dashboard, { replace: true })
    },
    onError: () => {
      toaster.create({ type: 'error', title: 'Login failed', description: 'Please check your username/password.' })
    },
  })

  return (
    <Box className="min-h-full bg-accent-radial">
      <Box className="mx-auto grid min-h-full place-items-center px-4 py-10">
        <Box className="w-full max-w-[420px] rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-6 shadow-glass backdrop-blur md:p-7">
          <Box className="mb-6">
            <Text className="font-heading text-2xl font-semibold text-text-primary">DummyBoard</Text>
            <Text className="mt-1 text-sm text-text-secondary">
              Sign in to continue. (Demo: <span className="font-mono">emilys / emilyspass</span>)
            </Text>
          </Box>

          <Box as="form"
            onSubmit={(e) => {
              e.preventDefault()
              if (!isFormValid || mutation.isPending) return
              mutation.mutate()
            }}
            className="flex flex-col gap-3"
          >
            <Box>
              <Text className="mb-2 text-sm font-medium text-text-secondary">Username</Text>
              <Input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                autoComplete="username"
                className="h-11 rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary text-text-primary placeholder:text-text-muted"
              />
            </Box>

            <Box>
              <Text className="mb-2 text-sm font-medium text-text-secondary">Password</Text>
              <Input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                type="password"
                autoComplete="current-password"
                className="h-11 rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary text-text-primary placeholder:text-text-muted"
              />
            </Box>

            <Button
              type="submit"
              disabled={!isFormValid || mutation.isPending}
              className="mt-2 h-11 rounded-xl bg-[rgba(79,142,247,0.90)] text-sm font-semibold text-white hover:bg-[rgba(79,142,247,0.96)]"
            >
              {mutation.isPending ? 'Signing in…' : 'Login'}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default LoginPage


