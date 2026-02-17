import { Suspense, lazy } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { ROUTES } from '../utils/constants'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { AnimatePresence, motion } from 'framer-motion'

const LoginPage = lazy(() => import('../pages/Auth/LoginPage'))
const DashboardPage = lazy(() => import('../pages/Dashboard/DashboardPage'))
const ProductsPage = lazy(() => import('../pages/Products/ProductsPage'))
const ProductDetailPage = lazy(() => import('../pages/Products/ProductDetailPage'))
const UsersPage = lazy(() => import('../pages/Users/UsersPage'))
const UserDetailPage = lazy(() => import('../pages/Users/UserDetailPage'))
const PostsPage = lazy(() => import('../pages/Posts/PostsPage'))
const TodosPage = lazy(() => import('../pages/Todos/TodosPage'))

function ProtectedRoute() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  if (!isAuthenticated) return <Navigate to={ROUTES.login} replace />
  return <Outlet />
}

function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
      className="min-h-full"
    >
      {children}
    </motion.div>
  )
}

export function AppRouter() {
  const location = useLocation()
  return (
    <Suspense fallback={null}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path={ROUTES.login}
            element={
              <PageTransition>
                <LoginPage />
              </PageTransition>
            }
          />

          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route
                path={ROUTES.dashboard}
                element={
                  <PageTransition>
                    <DashboardPage />
                  </PageTransition>
                }
              />
              <Route
                path={ROUTES.products}
                element={
                  <PageTransition>
                    <ProductsPage />
                  </PageTransition>
                }
              />
              <Route
                path="/products/:id"
                element={
                  <PageTransition>
                    <ProductDetailPage />
                  </PageTransition>
                }
              />
              <Route
                path={ROUTES.users}
                element={
                  <PageTransition>
                    <UsersPage />
                  </PageTransition>
                }
              />
              <Route
                path="/users/:id"
                element={
                  <PageTransition>
                    <UserDetailPage />
                  </PageTransition>
                }
              />
              <Route
                path={ROUTES.posts}
                element={
                  <PageTransition>
                    <PostsPage />
                  </PageTransition>
                }
              />
              <Route
                path={ROUTES.todos}
                element={
                  <PageTransition>
                    <TodosPage />
                  </PageTransition>
                }
              />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to={ROUTES.dashboard} replace />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  )
}

export default AppRouter


