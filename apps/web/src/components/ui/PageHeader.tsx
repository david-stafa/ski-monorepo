import { Link, type LinkProps } from '@tanstack/react-router'
import { ChevronLeftIcon } from 'lucide-react'
import type { ReactNode } from 'react'

type PageHeaderProps = {
	title: ReactNode
	/** The page this one belongs under. Leave off on top-level pages. */
	back?: LinkProps & { label: string }
	/** Sit next to the title. */
	badges?: ReactNode
	/** One line of facts under the title. */
	meta?: ReactNode
	/** Buttons on the right; on a phone, wide ones move below the title. */
	actions?: ReactNode
}

/** The top of every page: where it belongs, what it is and what can be done. */
export const PageHeader = ({ title, back, badges, meta, actions }: PageHeaderProps) => (
	<header className="flex flex-col items-start gap-1">
		{back && <BackLink {...back} />}

		<div className="flex w-full flex-wrap items-start justify-between gap-x-4 gap-y-3">
			{/* the 200px basis leaves room for two icon buttons beside it on any phone;
			    wider buttons go below, whatever the length of the title */}
			<div className="min-w-0 grow basis-50">
				{/* as tall as the buttons, so the title lines up with them */}
				<div className="flex min-h-9 flex-wrap items-center gap-2">
					<h1 className="min-w-0 text-2xl font-semibold tracking-tight text-balance wrap-break-word">
						{title}
					</h1>
					{badges}
				</div>
				{meta && <p className="mt-1 text-sm text-muted-foreground">{meta}</p>}
			</div>

			{actions && (
				// the invisible `after` makes each 36px button react to taps on 44px
				<div className="flex shrink-0 items-center gap-2 [&_button]:relative [&_button]:after:absolute [&_button]:after:-inset-1">
					{actions}
				</div>
			)}
		</div>
	</header>
)

const BackLink = ({ label, ...linkProps }: LinkProps & { label: string }) => (
	<Link
		{...linkProps}
		// the invisible `after` makes the short line easier to tap
		className="relative -ml-1 inline-flex max-w-full items-center gap-1 rounded-sm pr-1 text-sm text-muted-foreground outline-offset-2 after:absolute after:-inset-x-1 after:-inset-y-3 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
	>
		<ChevronLeftIcon className="size-4 shrink-0" />
		<span className="truncate">{label}</span>
	</Link>
)
