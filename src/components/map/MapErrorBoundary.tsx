import { Component, type ErrorInfo, type ReactNode } from 'react'
import { MapFallback } from './MapFallback'

type Props = {
  children: ReactNode
  onReset?: () => void
}

type State = { hasError: boolean }

/**
 * Catches Leaflet/React render failures so the rest of the app keeps working.
 */
export class MapErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Job map failed to render', error, info)
  }

  private handleRetry = () => {
    this.setState({ hasError: false })
    this.props.onReset?.()
  }

  render() {
    if (this.state.hasError) {
      return (
        <MapFallback
          title="Map failed to load"
          message="Something went wrong while loading the map. Check your connection and try again."
          onRetry={this.handleRetry}
        />
      )
    }

    return this.props.children
  }
}
