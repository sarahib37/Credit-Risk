import { ArrowUpRight } from 'lucide-react'

type Props = {}

export default function Footer({}: Props) {

  return (
    <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <p className="font-medium text-foreground">CrediScope — Machine Learning Credit Risk Assessment</p>
            <p className="mt-1">Developed as a machine learning portfolio project.</p>
          </div>
        </div>
      </footer>
  )
}