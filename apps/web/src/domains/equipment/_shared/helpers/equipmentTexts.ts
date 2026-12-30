import type { EquipmentItemType } from '@ski-blazek/db/browser'

type ConfirmTexts = { title: string; description: string; confirmLabel: string }

type EquipmentTexts = {
	addButton: string
	addTitle: string
	editTitle: string
	retire: ConfirmTexts
	activate: ConfirmTexts
	delete: ConfirmTexts
}

/** The words of the add button and the dialogs. Written out whole for each type,
 * because gender and number change most of the sentence in Czech. */
export const EQUIPMENT_TEXTS: Record<EquipmentItemType, EquipmentTexts> = {
	SKI: {
		addButton: 'Přidat lyže',
		addTitle: 'Přidat lyže',
		editTitle: 'Upravit lyže',
		retire: {
			title: 'Archivovat tyto lyže?',
			description: 'Nepůjde je rezervovat. Kdykoli je můžete znovu aktivovat.',
			confirmLabel: 'Archivovat lyže',
		},
		activate: {
			title: 'Aktivovat tyto lyže?',
			description: 'Znovu je půjde rezervovat.',
			confirmLabel: 'Aktivovat lyže',
		},
		delete: {
			title: 'Smazat tyto lyže?',
			description: 'Smažou se natrvalo. Nejde to vzít zpět.',
			confirmLabel: 'Smazat lyže',
		},
	},
	SKI_BOOT: {
		addButton: 'Přidat boty',
		addTitle: 'Přidat lyžařské boty',
		editTitle: 'Upravit lyžařské boty',
		retire: {
			title: 'Archivovat tyto lyžařské boty?',
			description: 'Nepůjde je rezervovat. Kdykoli je můžete znovu aktivovat.',
			confirmLabel: 'Archivovat boty',
		},
		activate: {
			title: 'Aktivovat tyto lyžařské boty?',
			description: 'Znovu je půjde rezervovat.',
			confirmLabel: 'Aktivovat boty',
		},
		delete: {
			title: 'Smazat tyto lyžařské boty?',
			description: 'Smažou se natrvalo. Nejde to vzít zpět.',
			confirmLabel: 'Smazat boty',
		},
	},
	SNOWBOARD: {
		addButton: 'Přidat snowboard',
		addTitle: 'Přidat snowboard',
		editTitle: 'Upravit snowboard',
		retire: {
			title: 'Archivovat tento snowboard?',
			description: 'Nepůjde ho rezervovat. Kdykoli ho můžete znovu aktivovat.',
			confirmLabel: 'Archivovat snowboard',
		},
		activate: {
			title: 'Aktivovat tento snowboard?',
			description: 'Znovu ho půjde rezervovat.',
			confirmLabel: 'Aktivovat snowboard',
		},
		delete: {
			title: 'Smazat tento snowboard?',
			description: 'Smaže se natrvalo. Nejde to vzít zpět.',
			confirmLabel: 'Smazat snowboard',
		},
	},
	SNOWBOARD_BOOT: {
		addButton: 'Přidat boty',
		addTitle: 'Přidat snowboardové boty',
		editTitle: 'Upravit snowboardové boty',
		retire: {
			title: 'Archivovat tyto snowboardové boty?',
			description: 'Nepůjde je rezervovat. Kdykoli je můžete znovu aktivovat.',
			confirmLabel: 'Archivovat boty',
		},
		activate: {
			title: 'Aktivovat tyto snowboardové boty?',
			description: 'Znovu je půjde rezervovat.',
			confirmLabel: 'Aktivovat boty',
		},
		delete: {
			title: 'Smazat tyto snowboardové boty?',
			description: 'Smažou se natrvalo. Nejde to vzít zpět.',
			confirmLabel: 'Smazat boty',
		},
	},
	HELMET: {
		addButton: 'Přidat helmu',
		addTitle: 'Přidat helmu',
		editTitle: 'Upravit helmu',
		retire: {
			title: 'Archivovat tuto helmu?',
			description: 'Nepůjde ji rezervovat. Kdykoli ji můžete znovu aktivovat.',
			confirmLabel: 'Archivovat helmu',
		},
		activate: {
			title: 'Aktivovat tuto helmu?',
			description: 'Znovu ji půjde rezervovat.',
			confirmLabel: 'Aktivovat helmu',
		},
		delete: {
			title: 'Smazat tuto helmu?',
			description: 'Smaže se natrvalo. Nejde to vzít zpět.',
			confirmLabel: 'Smazat helmu',
		},
	},
}
