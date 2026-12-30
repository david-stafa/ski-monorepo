import { BoaBadge } from '~/domains/equipment/_shared/components/badges/BoaBadge'
import { KidsBadge } from '~/domains/equipment/_shared/components/badges/KidsBadge'
import { LengthBadge } from '~/domains/equipment/_shared/components/badges/LengthBadge'
import type { SnowboardBootDetail } from '~/domains/equipment/_shared/types'
import { OptionName, OptionRow } from './OptionRow'

export const SnowboardBootOption = ({
	article,
	boot,
}: {
	article: string
	boot: SnowboardBootDetail
}) => (
	<OptionRow
		article={article}
		flags={
			<>
				{boot.isBoa && <BoaBadge />}
				{boot.isKids && <KidsBadge />}
			</>
		}
	>
		<LengthBadge length={boot.length} unit="mp" />
		<OptionName brand={boot.brand} model={boot.model} />
	</OptionRow>
)
