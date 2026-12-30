import { PropertyTag } from '~/components/ui/PropertyTag'
import { GogglesBadge } from '~/domains/equipment/_shared/components/badges/GogglesBadge'
import { colorLabel } from '~/domains/equipment/_shared/helpers/colorOptions'
import type { HelmetDetail } from '~/domains/equipment/_shared/types'
import { formatCircumference, helmetSizeLabel } from '~/domains/equipment/helmet/helmetOptions'
import { OptionName, OptionRow } from './OptionRow'

export const HelmetOption = ({ article, helmet }: { article: string; helmet: HelmetDetail }) => {
	// Both are optional until stocktaking fills them in, so each drops out on its
	// own rather than rendering the table dash in a picker row.
	const hasCircumference = helmet.circumferenceMin !== null && helmet.circumferenceMax !== null

	return (
		<OptionRow
			article={article}
			flags={helmet.withIntegratedGoggles ? <GogglesBadge /> : undefined}
		>
			{helmet.size && <PropertyTag>{helmetSizeLabel(helmet.size)}</PropertyTag>}
			<OptionName brand={helmet.brand} model={helmet.model} />
			<span className="text-muted-foreground">{colorLabel(helmet.color)}</span>
			{hasCircumference && (
				<span className="text-xs text-muted-foreground tabular-nums">
					{formatCircumference(helmet.circumferenceMin, helmet.circumferenceMax)}
				</span>
			)}
		</OptionRow>
	)
}
