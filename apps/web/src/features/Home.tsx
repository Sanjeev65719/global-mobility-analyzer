import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { Badge, DataTable, ScoreBar, SkillChip } from '../design/components'

const candidates = [
  { id: 'C-1042', name: 'Jordan Lee', role: 'Regional Operations Lead', country: 'Germany', score: 91, status: 'Ready for review' },
  { id: 'C-1038', name: 'Morgan Patel', role: 'Regional Operations Lead', country: 'Germany', score: 86, status: 'Evidence available' },
  { id: 'C-1029', name: 'Riley Chen', role: 'Regional Operations Lead', country: 'Germany', score: 82, status: 'Evidence available' },
  { id: 'C-1021', name: 'Taylor Kim', role: 'Regional Operations Lead', country: 'Germany', score: 77, status: 'Needs review' },
]

export default function Home() {
  return (
    <div className="page-section">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Sample review queue</p>
          <h1>Review overview</h1>
          <p className="lede">A clear view of current mobility applications and review work.</p>
        </div>
      </div>

      <div className="overview-strip" aria-label="Review summary">
        <div className="overview-item">
          <span className="overview-value">24</span>
          <span>Open applications</span>
        </div>
        <div className="overview-item">
          <span className="overview-value">8</span>
          <span>Ready for review</span>
        </div>
        <div className="overview-item">
          <span className="overview-value">3</span>
          <span>Decisions due this week</span>
        </div>
        <div className="overview-item overview-trend">
          <span className="overview-value"><ArrowDown size={18} /> 12%</span>
          <span>Median review time</span>
          <span className="subtle-copy">vs. previous month</span>
        </div>
      </div>

      <section className="shortlist-section" aria-labelledby="shortlist-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Synthetic demonstration records</p>
            <h2 id="shortlist-title">Priority shortlist</h2>
          </div>
          <Link className="button button-quiet" to="/applications">
            View all applications <ArrowUp className="arrow-turn" size={15} />
          </Link>
        </div>

        <DataTable>
          <thead>
            <tr>
              <th scope="col">Candidate</th>
              <th scope="col">Assignment role</th>
              <th scope="col">Destination</th>
              <th scope="col">Role fit</th>
              <th scope="col">Review status</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate) => (
              <tr key={candidate.id}>
                <th scope="row">
                  <span className="candidate-name">{candidate.name}</span>
                  <span className="candidate-id">{candidate.id}</span>
                </th>
                <td>{candidate.role}</td>
                <td>{candidate.country}</td>
                <td className="score-cell">
                  <ScoreBar label={`Role fit score for ${candidate.name}`} score={candidate.score} />
                </td>
                <td>
                  <Badge tone={candidate.status === 'Needs review' ? 'warning' : 'neutral'}>
                    {candidate.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </DataTable>
        <div className="table-footer">
          <span>Showing 4 synthetic applications</span>
        </div>
      </section>

      <section className="focus-note" aria-labelledby="focus-heading">
        <div>
          <p className="eyebrow">Review focus</p>
          <h2 id="focus-heading">Skills evidence ready</h2>
          <p>These applications include role-related experience snippets for quick review.</p>
        </div>
        <div className="skill-list" aria-label="Skills in this shortlist">
          <SkillChip>Team leadership</SkillChip>
          <SkillChip>Operations planning</SkillChip>
          <SkillChip>Cross-border delivery</SkillChip>
        </div>
      </section>

      <p className="data-note">Synthetic demonstration records. Scores support review; people make decisions.</p>
    </div>
  )
}
