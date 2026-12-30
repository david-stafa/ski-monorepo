import type { Gender } from '@ski-blazek/db/browser'
import { withFieldGroup } from '~/components/form/SharedFormFields'
import { adultGenderOptions, kidsGenderOptions } from '../helpers/genderOptions'

/** The gender of gear that also comes for kids: its words follow "Dětské". Map
 * it onto the form with `fields={{ gender: 'gender', isKids: 'isKids' }}`. */
export const GenderField = withFieldGroup({
	defaultValues: { gender: null, isKids: false } as { gender: Gender | null; isKids: boolean },
	render: function GenderFieldGroup({ group }) {
		return (
			<group.Subscribe
				selector={(state) => state.values.isKids}
				children={(isKids) => (
					<group.AppField
						name="gender"
						children={(field) => (
							<field.SegmentedField
								label="Pohlaví"
								options={isKids ? kidsGenderOptions : adultGenderOptions}
								noneLabel="Unisex"
							/>
						)}
					/>
				)}
			/>
		)
	},
})
