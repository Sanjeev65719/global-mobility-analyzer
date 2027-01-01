import { useState } from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: 'primary' | 'secondary' | 'quiet' | 'danger'
}

export function Button({ tone = 'secondary', className = '', ...props }: ButtonProps) {
  return <button className={`button button-${tone} ${className}`} {...props} />
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`input ${props.className ?? ''}`} {...props} />
}

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode
  tone?: 'neutral' | 'positive' | 'warning' | 'critical'
}) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

export function SkillChip({ children }: { children: ReactNode }) {
  return <span className="skill-chip">{children}</span>
}

export function DataTable({ children }: { children: ReactNode }) {
  return (
    <div className="table-scroll">
      <table className="data-table">{children}</table>
    </div>
  )
}

export function Tabs({
  tabs,
  value,
  onChange,
}: {
  tabs: { id: string; label: string; content: ReactNode }[]
  value: string
  onChange: (value: string) => void
}) {
  const activeTab = tabs.find((tab) => tab.id === value) ?? tabs[0]

  function moveTab(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const index = tabs.findIndex((tab) => tab.id === value)
    const nextIndex =
      event.key === 'ArrowRight'
        ? (index + 1) % tabs.length
        : (index - 1 + tabs.length) % tabs.length
    onChange(tabs[nextIndex].id)
    document.getElementById(`tab-${tabs[nextIndex].id}`)?.focus()
  }

  return (
    <section>
      <div className="tabs-list" role="tablist" aria-label="Gallery examples" onKeyDown={moveTab}>
        {tabs.map((tab) => (
          <button
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={value === tab.id}
            aria-controls={`panel-${tab.id}`}
            tabIndex={value === tab.id ? 0 : -1}
            className="tab"
            key={tab.id}
            onClick={() => onChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {activeTab && (
        <div
          role="tabpanel"
          id={`panel-${activeTab.id}`}
          aria-labelledby={`tab-${activeTab.id}`}
          className="tab-panel"
          tabIndex={0}
        >
          {activeTab.content}
        </div>
      )}
    </section>
  )
}

export function Modal({
  trigger,
  title,
  description,
  children,
}: {
  trigger: ReactNode
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="dialog-overlay" />
        <DialogPrimitive.Content className="dialog-content">
          <DialogPrimitive.Title className="dialog-title">{title}</DialogPrimitive.Title>
          {description && <DialogPrimitive.Description>{description}</DialogPrimitive.Description>}
          {children}
          <DialogPrimitive.Close asChild>
            <Button className="dialog-close">Close</Button>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export function Drawer({
  trigger,
  title,
  children,
}: {
  trigger: ReactNode
  title: string
  children: ReactNode
}) {
  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="dialog-overlay" />
        <DialogPrimitive.Content className="dialog-content drawer-content">
          <DialogPrimitive.Title className="dialog-title">{title}</DialogPrimitive.Title>
          {children}
          <DialogPrimitive.Close asChild>
            <Button>Close panel</Button>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export function Toast({ children }: { children: ReactNode }) {
  return (
    <div className="toast" role="status" aria-live="polite">
      {children}
    </div>
  )
}

export function EmptyState({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  )
}

export function Skeleton({ label }: { label: string }) {
  return <div className="skeleton" role="status" aria-label={label} />
}

export function ScoreBar({ label, score }: { label: string; score: number }) {
  const boundedScore = Math.max(0, Math.min(100, score))

  return (
    <div className="score-bar">
      <div className="score-bar-heading">
        <span>{label}</span>
        <span className="score-value">{boundedScore}</span>
      </div>
      <div
        className="score-track"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={boundedScore}
      >
        <span style={{ width: `${boundedScore}%` }} />
      </div>
    </div>
  )
}

export function EvidenceHighlight({ children }: { children: ReactNode }) {
  return <mark className="evidence-highlight">{children}</mark>
}

export function GalleryDialogButton() {
  const [notice, setNotice] = useState('')

  return (
    <div className="inline-controls">
      <Modal
        trigger={<Button tone="primary">Open decision dialog</Button>}
        title="Confirm review action"
        description="This sample dialog demonstrates a keyboard-accessible confirmation."
      >
        <p>Decision records are designed to require a reason when rejecting or overriding.</p>
        <Button
          tone="primary"
          onClick={() => setNotice('Sample decision confirmed')}
        >
          Confirm sample
        </Button>
      </Modal>
      <Drawer
        trigger={<Button>Open detail drawer</Button>}
        title="Review detail"
      >
        <p>Supporting detail can sit alongside a shortlist without leaving the current view.</p>
      </Drawer>
      <Button onClick={() => setNotice('Saved')}>Save sample</Button>
      {notice && <Toast>{notice}</Toast>}
    </div>
  )
}
