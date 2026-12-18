import type { ReactNode } from 'react'
interface Props { title: string; description: string; action?: ReactNode }
export function PageHeading({ title, description, action }: Props) {
  return <header className="page-heading"><div><h1>{title}</h1><p>{description}</p></div>{action}</header>
}
