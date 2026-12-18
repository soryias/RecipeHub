import { Link } from 'react-router-dom'
import { PageHeading } from '../components/PageHeading'
export function NotFoundPage() {
  return <div className="narrow"><PageHeading title="Page not found" description="We couldn't find that page. Return home or browse the recipe collection." /><div className="actions"><Link to="/" className="button button--primary">Go home</Link><Link to="/recipes" className="button button--secondary">Browse recipes</Link></div></div>
}
