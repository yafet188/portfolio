import { Link } from 'react-router-dom'
import './ProjCard.css'

export const displayTitle = ({ title, status }) =>
  status === 'In Progress' ? `${title} (In Progress)` : title

/* `plain` leaves out the name tab that slides in on hover */
export default function ProjCard({ project, plain = false }) {
  const title = displayTitle(project)
  return (
    <Link to={`/projects/${project.slug}`} className="proj-card" aria-label={title}>
      <img src={project.featuredImage} alt="" className="proj-card__img" />
      {!plain && <span className="proj-card__name">{title}</span>}
    </Link>
  )
}
