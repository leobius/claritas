import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  readonly children: ReactNode
  readonly onLeave?: () => void
}

interface State {
  readonly failed: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Falha ao mostrar a tela', error, info.componentStack)
  }

  private readonly leave = () => {
    this.setState({ failed: false })
    this.props.onLeave?.()
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <section className="panel screen-error" role="alert">
        <h1 className="panel-title">Esta tela não abriu</h1>
        <p className="card-text">Algo falhou ao mostrar esta parte da Claritas. As suas anotações continuam guardadas no aparelho.</p>
        <div className="button-row">
          {this.props.onLeave && (
            <button type="button" className="button primary" onClick={this.leave}>
              Voltar para Hoje
            </button>
          )}
          <button type="button" className={this.props.onLeave ? 'button secondary' : 'button primary'} onClick={() => window.location.reload()}>
            Abrir de novo
          </button>
        </div>
      </section>
    )
  }
}
