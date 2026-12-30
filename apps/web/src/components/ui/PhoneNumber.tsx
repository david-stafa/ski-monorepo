import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { formatPhone, phoneHref } from '~/lib/format'

/** A customer's phone number. On a phone a tap starts a call; on a computer it
 * stays plain text, which is easier to copy. */
export const PhoneNumber = ({ phone }: { phone: string }) => {
	const isMobile = useIsMobile()

	if (!isMobile) return <span className="tabular-nums">{formatPhone(phone)}</span>

	return (
		// Not a link: Sentry's replay masks text but not `href`, so the number would leave
		// with it (ADR-0002)
		<button
			type="button"
			onClick={(event) => {
				// table rows open the reservation on click
				event.stopPropagation()
				window.location.href = phoneHref(phone)
			}}
			// the padding makes it easier to hit, the margin keeps the layout as it was
			className="-mx-1 -my-3 inline-block px-1 py-3 text-primary tabular-nums dark:text-blue-300"
		>
			{formatPhone(phone)}
		</button>
	)
}
