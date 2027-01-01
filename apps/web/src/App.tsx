import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import * as Dialog from '@radix-ui/react-dialog'
import {
  Activity,
  BookOpenText,
  BriefcaseBusiness,
  Command,
  FileStack,
  LayoutDashboard,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  UsersRound,
  X,
} from 'lucide-react'
import { Button, Input } from './design/components'
import ErrorBoundary from './design/ErrorBoundary'
import Home from './features/Home'
import ComponentGallery from './features/ComponentGallery'

type Role = 'reviewer' | 'manager' | 'auditor'
type Theme = 'light' | 'dark'

const navigation = [
  { label: 'Overview', path: '/', icon: LayoutDashboard, roles: ['reviewer', 'manager', 'auditor'] },
  { label: 'Shortlist', path: '/shortlist', icon: UsersRound, roles: ['reviewer', 'manager'] },
  { label: 'Applications', path: '/applications', icon: FileStack, roles: ['reviewer', 'manager'] },
  { label: 'Roles', path: '/roles', icon: BriefcaseBusiness, roles: ['manager'] },
  { label: 'Policies', path: '/policies', icon: BookOpenText, roles: ['reviewer', 'manager', 'auditor'] },
  { label: 'Training', path: '/training', icon: Activity, roles: ['reviewer', 'manager'] },
  { label: 'Audit log', path: '/audit', icon: ShieldCheck, roles: ['auditor'] },
  { label: 'Components', path: '/components', icon: Command, roles: ['reviewer', 'manager', 'auditor'] },
]

function getStoredTheme(): Theme {
  if (import.meta.env.MODE === 'test') return 'light'
  return window.localStorage?.getItem('gma-theme') === 'dark' ? 'dark' : 'light'
}

function NotReady({ title }: { title: string }) {
  return (
    <section className="page-section">
      <p className="eyebrow">Workspace</p>
      <h1>{title}</h1>
      <p className="lede">This view is planned for a later project phase.</p>
    </section>
  )
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getStoredTheme)
  const [role, setRole] = useState<Role>('reviewer')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [paletteQuery, setPaletteQuery] = useState('')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const navigate = useNavigate()

  const visibleNavigation = navigation.filter((item) => item.roles.includes(role))
  const matchingNavigation = useMemo(
    () =>
      visibleNavigation.filter((item) =>
        item.label.toLowerCase().includes(paletteQuery.toLowerCase()),
      ),
    [paletteQuery, visibleNavigation],
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    if (import.meta.env.MODE !== 'test') {
      window.localStorage?.setItem('gma-theme', theme)
    }
  }, [theme])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen(true)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  function goTo(path: string) {
    navigate(path)
    setPaletteOpen(false)
    setPaletteQuery('')
    setMobileNavOpen(false)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-brand">
          <Button
            className="mobile-nav-toggle"
            tone="quiet"
            aria-label={mobileNavOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((open) => !open)}
          >
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
          <Link className="brand" to="/">
            <span className="brand-mark" aria-hidden="true">G</span>
            <span>Global Mobility Analyzer</span>
          </Link>
        </div>
        <div className="topbar-tools">
          <Button
            className="command-button"
            onClick={() => setPaletteOpen(true)}
            aria-haspopup="dialog"
          >
            <Search size={16} aria-hidden="true" />
            <span>Search workspace</span>
            <kbd><Command size={11} aria-hidden="true" /> K</kbd>
          </Button>
          <label className="role-picker">
            <span className="visually-hidden">Workspace role</span>
            <select value={role} onChange={(event) => setRole(event.target.value as Role)}>
              <option value="reviewer">Reviewer</option>
              <option value="manager">Mobility manager</option>
              <option value="auditor">Auditor</option>
            </select>
          </label>
          <Button
            tone="quiet"
            className="theme-toggle"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </Button>
        </div>
      </header>

      <div className="workspace">
        <aside
          className={`sidebar ${mobileNavOpen ? 'sidebar-open' : ''}`}
          aria-label="Workspace navigation"
        >
          <div className="sidebar-heading">Review workspace</div>
          <nav className="primary-nav">
            {visibleNavigation.map(({ label, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`}
                onClick={() => setMobileNavOpen(false)}
              >
                <Icon size={17} aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="sidebar-footer">
            <span className="status-dot" aria-hidden="true" />
            Synthetic workspace
          </div>
        </aside>

        <main className="main-content" id="main-content">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/components" element={<ComponentGallery />} />
              {navigation
                .filter((item) => item.path !== '/' && item.path !== '/shortlist' && item.path !== '/components')
                .map((item) => (
                  <Route
                    key={item.path}
                    path={item.path}
                    element={<NotReady title={item.label} />}
                  />
                ))}
              <Route path="/shortlist" element={<NotReady title="Shortlist" />} />
              <Route path="*" element={<NotReady title="Page not found" />} />
            </Routes>
          </ErrorBoundary>
        </main>
      </div>

      <Dialog.Root
        open={paletteOpen}
        onOpenChange={(open) => {
          setPaletteOpen(open)
          if (!open) setPaletteQuery('')
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay palette-overlay" />
          <Dialog.Content className="dialog-content command-palette">
            <Dialog.Title className="visually-hidden">Search workspace</Dialog.Title>
            <div className="palette-search">
              <Search size={18} aria-hidden="true" />
              <Input
                autoFocus
                aria-label="Search navigation"
                placeholder="Search pages"
                value={paletteQuery}
                onChange={(event) => setPaletteQuery(event.target.value)}
              />
              <Dialog.Close asChild>
                <Button tone="quiet" aria-label="Close search"><X size={17} /></Button>
              </Dialog.Close>
            </div>
            <div className="palette-results">
              {matchingNavigation.length > 0 ? (
                matchingNavigation.map((item) => (
                  <button
                    className="palette-result"
                    type="button"
                    key={item.path}
                    onClick={() => goTo(item.path)}
                  >
                    {item.label}
                    <span>Open page</span>
                  </button>
                ))
              ) : <p className="palette-empty">No workspace pages match “{paletteQuery}”.</p>}
            </div>
            <p className="palette-hint">Use Ctrl+K or ⌘K to open search</p>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}
