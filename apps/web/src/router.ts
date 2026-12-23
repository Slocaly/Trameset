import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router'
import { AppLayout } from './AppLayout.tsx'
import { HomeRedirect } from './pages/HomeRedirect.tsx'
import { InterviewsPage } from './pages/InterviewsPage.tsx'
import { QuestionsPage } from './pages/QuestionsPage.tsx'
import { SettingsPage } from './pages/SettingsPage.tsx'

const rootRoute = createRootRoute({ component: AppLayout })

const homeRoute = createRoute({
  component: HomeRedirect,
  getParentRoute: () => rootRoute,
  path: '/',
})

const interviewsRoute = createRoute({
  component: InterviewsPage,
  getParentRoute: () => rootRoute,
  path: '/interviews',
})

const questionsRoute = createRoute({
  component: QuestionsPage,
  getParentRoute: () => rootRoute,
  path: '/questions',
})

const settingsRoute = createRoute({
  component: SettingsPage,
  getParentRoute: () => rootRoute,
  path: '/settings',
})

const routeTree = rootRoute.addChildren([homeRoute, interviewsRoute, questionsRoute, settingsRoute])

const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

export { router, routeTree }
