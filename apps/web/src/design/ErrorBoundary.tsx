import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Button } from './components'

type Props = { children: ReactNode }
type State = { hasError: boolean }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Workspace render failed', error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="page-section" role="alert">
          <p className="eyebrow">Workspace error</p>
          <h1>This page could not be displayed</h1>
          <p className="lede">Reload the page. If the problem continues, contact your workspace administrator.</p>
          <Button tone="primary" onClick={() => window.location.reload()}>Reload page</Button>
        </main>
      )
    }

    return this.props.children
  }
}
