import { useState } from 'react'
import {
  Badge,
  Button,
  DataTable,
  EmptyState,
  EvidenceHighlight,
  GalleryDialogButton,
  Input,
  ScoreBar,
  SkillChip,
  Skeleton,
  Tabs,
  Toast,
} from '../design/components'

export default function ComponentGallery() {
  const [activeTab, setActiveTab] = useState('controls')
  const tabs = [
    {
      id: 'controls',
      label: 'Controls',
      content: (
        <div className="gallery-row">
          <label className="gallery-field">
            <span>Search candidates</span>
            <Input placeholder="Name, role, or skill" />
          </label>
          <Button tone="primary">Save view</Button>
          <Button>Cancel</Button>
          <Button tone="danger">Reject</Button>
        </div>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      content: (
        <div className="gallery-row">
          <Badge>In review</Badge>
          <Badge tone="positive">Evidence ready</Badge>
          <Badge tone="warning">Needs attention</Badge>
          <Badge tone="critical">Service issue</Badge>
        </div>
      ),
    },
    {
      id: 'evidence',
      label: 'Evidence',
      content: (
        <div className="evidence-sample">
          <p>Resume excerpt · Operations leadership</p>
          <blockquote>
            Led a <EvidenceHighlight>distributed team across three European hubs</EvidenceHighlight>
            {' '}and coordinated quarterly operating plans.
          </blockquote>
          <ScoreBar label="Relevant experience" score={84} />
          <div className="gallery-row"><SkillChip>Operations planning</SkillChip><SkillChip>Team leadership</SkillChip></div>
        </div>
      ),
    },
  ]

  return (
    <div className="page-section gallery-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Design reference</p>
          <h1>Component gallery</h1>
          <p className="lede">Interaction and visual patterns used across the review workspace.</p>
        </div>
      </div>

      <section className="gallery-section" aria-labelledby="gallery-tabs-title">
        <h2 id="gallery-tabs-title">Controls and evidence</h2>
        <Tabs tabs={tabs} value={activeTab} onChange={setActiveTab} />
      </section>

      <section className="gallery-section" aria-labelledby="gallery-table-title">
        <h2 id="gallery-table-title">Table and score</h2>
        <DataTable>
          <thead>
            <tr><th scope="col">Candidate</th><th scope="col">Role fit</th><th scope="col">Status</th></tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Jordan Lee</th>
              <td><ScoreBar label="Jordan Lee role fit" score={91} /></td>
              <td><Badge tone="positive">Evidence ready</Badge></td>
            </tr>
          </tbody>
        </DataTable>
      </section>

      <section className="gallery-section" aria-labelledby="gallery-dialog-title">
        <h2 id="gallery-dialog-title">Dialog, drawer, and feedback</h2>
        <GalleryDialogButton />
      </section>

      <section className="gallery-section gallery-states" aria-labelledby="gallery-states-title">
        <h2 id="gallery-states-title">Loading and empty states</h2>
        <Skeleton label="Loading shortlist rows" />
        <EmptyState title="No saved views yet">
          Save a filter set to return to the same review queue later.
        </EmptyState>
        <Toast>Changes saved</Toast>
      </section>
    </div>
  )
}
