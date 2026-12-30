import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { PhoneIcon } from 'lucide-react'
import { formatPhone, phoneHref } from '~/lib/format'

type PhoneNumberProps = {
	phone: string
	/** Shows on a phone that a tap starts a call. */
	withIcon?: boolean
}

/** A customer's phone number. On a phone it is a link that starts a call; on a
 * computer it stays plain text, which is easier to copy. */
export const PhoneNumber = ({ phone, withIcon = false }: PhoneNumberProps) => {
	const isMobile = useIsMobile()

	if (!isMobile) return <span className="tabular-nums">{formatPhone(phone)}</span>

	return (
		<a
			href={phoneHref(phone)}
			// table rows open the reservation on click
			onClick={(event) => event.stopPropagation()}
			// the padding makes it easier to hit, the margin keeps the layout as it was
			className="relative -mx-1 -my-3 inline-flex items-center gap-1 px-1 py-3 text-primary tabular-nums dark:text-blue-300"
		>
			{withIcon && <PhoneIcon className="size-3.5" />}
			{formatPhone(phone)}
		</a>
	)
}
