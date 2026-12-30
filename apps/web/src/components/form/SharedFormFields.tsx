import { Button } from '@ski-blazek/ui/components/button'
import { Checkbox } from '@ski-blazek/ui/components/checkbox'
import {
	Combobox,
	ComboboxContent,
	ComboboxEmpty,
	ComboboxInput,
	ComboboxItem,
	ComboboxList,
} from '@ski-blazek/ui/components/combobox'
import { CreatableCombobox } from '@ski-blazek/ui/components/creatable-combobox'
import { Input } from '@ski-blazek/ui/components/input'
import { Label } from '@ski-blazek/ui/components/label'
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from '@ski-blazek/ui/components/select'
import { Textarea } from '@ski-blazek/ui/components/textarea'
import { Toggle } from '@ski-blazek/ui/components/toggle'
import { ToggleGroup, ToggleGroupItem } from '@ski-blazek/ui/components/toggle-group'
import { cn } from '@ski-blazek/ui/lib/utils'
import { createFormHook, createFormHookContexts } from '@tanstack/react-form'
import { CheckIcon, LoaderIcon } from 'lucide-react'
import * as React from 'react'
import { FieldInfo } from './FieldInfo'

export const { fieldContext, useFieldContext, formContext, useFormContext } =
	createFormHookContexts()

function TextField({ label, ...props }: { label: string } & React.ComponentProps<typeof Input>) {
	const field = useFieldContext<string | null>()
	return (
		<div className="flex flex-col gap-2">
			<Label htmlFor={field.name}>{label}</Label>
			<Input
				id={field.name}
				value={field.state.value ?? ''}
				aria-invalid={field.state.meta.isTouched && !field.state.meta.isValid}
				onBlur={field.handleBlur}
				onChange={(e) => field.handleChange(e.target.value === '' ? null : e.target.value)}
				{...props}
			/>
			<FieldInfo field={field} />
		</div>
	)
}

function TextAreaField({
	label,
	...props
}: { label: string } & React.ComponentProps<typeof Textarea>) {
	const field = useFieldContext<string | null>()
	return (
		<div className="flex flex-col gap-2">
			<Label htmlFor={field.name}>{label}</Label>
			<Textarea
				id={field.name}
				value={field.state.value ?? ''}
				aria-invalid={field.state.meta.isTouched && !field.state.meta.isValid}
				onBlur={field.handleBlur}
				onChange={(e) => field.handleChange(e.target.value)}
				{...props}
			/>
			<FieldInfo field={field} />
		</div>
	)
}

function NumberField({ label, ...props }: { label: string } & React.ComponentProps<typeof Input>) {
	const field = useFieldContext<number | null>()
	return (
		<div className="flex flex-col gap-2">
			<Label htmlFor={field.name}>{label}</Label>
			<Input
				type="number"
				id={field.name}
				value={field.state.value ?? ''}
				aria-invalid={field.state.meta.isTouched && !field.state.meta.isValid}
				onBlur={field.handleBlur}
				onChange={(e) => field.handleChange(e.target.value === '' ? null : e.target.valueAsNumber)}
				{...props}
			/>
			<FieldInfo field={field} />
		</div>
	)
}

function CheckboxField({
	label,
	orientation = 'inline',
	className,
	...props
}: {
	label: string
	/**
	 * `inline` puts the label beside the box — right for a group of standalone
	 * toggles. `stacked` puts it above, matching TextField/SelectField, so the
	 * field lines up when it shares a row with them.
	 */
	orientation?: 'inline' | 'stacked'
} & React.ComponentProps<typeof Checkbox>) {
	const field = useFieldContext<boolean>()
	const checkbox = (
		<Checkbox
			id={field.name}
			checked={field.state.value}
			onBlur={field.handleBlur}
			onCheckedChange={(checked) => field.handleChange(checked === true)}
			className={cn('h-6 w-6', className)}
			{...props}
		/>
	)

	if (orientation === 'stacked') {
		return (
			<div className="flex flex-col gap-2">
				<Label htmlFor={field.name}>{label}</Label>
				{/* h-9 is the Input / SelectTrigger height, so the box sits on the
            same line as the controls next to it */}
				<div className="flex h-9 items-center">{checkbox}</div>
				<FieldInfo field={field} />
			</div>
		)
	}

	return (
		<div className="flex gap-2">
			<Label htmlFor={field.name}>{label}</Label>
			{checkbox}
			<FieldInfo field={field} />
		</div>
	)
}

export type SelectFieldOption<TValue extends string | number = string> = {
	value: TValue
	label: string
	disabled?: boolean
	/** Optional rich rendering for the dropdown row. `label` is still what the
	 * input shows and what typing filters on, so it stays a plain string. */
	content?: React.ReactNode
}

const NONE_VALUE = '__none__'

/**
 * Presentational only — it takes ready-made options. Anything that has to
 * *fetch* its options composes this from its own domain folder rather than
 * pulling data-loading into the shared form kit.
 *
 * Base UI's Select only speaks strings, so option values are stringified on the
 * way in and mapped back to the original option on the way out — that keeps a
 * numeric field (pole length) numeric in form state.
 */
export function SelectField<TValue extends string | number = string>({
	label,
	options,
	placeholder,
	isLoading = false,
	withoutNoneOption = false,
	noneLabel = 'Žádné',
	className,
	...props
}: {
	label: string
	options: SelectFieldOption<TValue>[]
	placeholder?: string
	isLoading?: boolean
	withoutNoneOption?: boolean
	noneLabel?: string
	className?: string
} & React.ComponentProps<typeof Select>) {
	const field = useFieldContext<TValue | null>()
	const items: Record<string, React.ReactNode> = {
		[NONE_VALUE]: noneLabel,
		...Object.fromEntries(options.map((option) => [String(option.value), option.label])),
	}
	return (
		<div className="flex flex-col gap-2">
			<Label htmlFor={field.name}>{label}</Label>
			<Select
				// Base UI's `<SelectValue>` renders the raw value unless the root is
				// given an `items` map — that map is what shows the option's label.
				items={items}
				// null is Base UI's "no value" — it keeps the Select controlled while
				// empty and lets `<SelectValue>` fall back to the placeholder
				value={field.state.value == null ? null : String(field.state.value)}
				onValueChange={(value) => {
					if (value === NONE_VALUE) return field.handleChange(null)
					const option = options.find((o) => String(o.value) === value)
					field.handleChange(option ? option.value : null)
				}}
				disabled={isLoading}
				{...props}
			>
				<SelectTrigger
					id={field.name}
					onBlur={field.handleBlur}
					className={className ?? 'w-fit max-w-52 min-w-40'}
				>
					<SelectValue
						placeholder={isLoading ? 'Načítání…' : (placeholder ?? `Vyberte ${label}`)}
					/>
				</SelectTrigger>
				<SelectContent className="w-fit">
					<SelectGroup>
						<SelectLabel>{label}</SelectLabel>
						{!withoutNoneOption && <SelectItem value={NONE_VALUE}>{noneLabel}</SelectItem>}
						{options.map((option) => (
							<SelectItem
								value={String(option.value)}
								key={option.value}
								disabled={option.disabled}
							>
								{option.label}
							</SelectItem>
						))}
					</SelectGroup>
				</SelectContent>
			</Select>
			<FieldInfo field={field} />
		</div>
	)
}

/**
 * Pick a brand from the list, or type one that isn't on it. Kept separate from
 * `CreatableNumberComboboxField` rather than made generic: the two differ only in
 * how a typed-in value is read back, and two short obvious components beat one
 * with a parser prop.
 */
function CreatableComboboxField({
	label,
	options,
	placeholder,
	className,
	...props
}: {
	label: string
	options: SelectFieldOption<string>[]
	placeholder?: string
	className?: string
} & Omit<
	React.ComponentProps<typeof CreatableCombobox>,
	'value' | 'onValueChange' | 'options' | 'label'
>) {
	const field = useFieldContext<string | null>()
	return (
		<div className="flex flex-col gap-2">
			<Label htmlFor={field.name}>{label}</Label>
			<CreatableCombobox
				id={field.name}
				value={field.state.value ?? ''}
				onValueChange={(value) => field.handleChange(value === '' ? null : value)}
				onBlur={field.handleBlur}
				options={options}
				// Deliberately not `Vyberte ${label}` — Czech would need the label in
				// the accusative, so callers pass the wording when it matters.
				placeholder={placeholder ?? 'Vyberte…'}
				emptyText="Nic nenalezeno."
				customValueLabel={(search) => `Použít „${search}“`}
				className={className ?? 'max-w-48'}
				{...props}
			/>
			<FieldInfo field={field} />
		</div>
	)
}

/** Digits with an optional half step — `165`, `26.5` and `26,5` all pass. */
const NUMERIC_INPUT = /^\d+([.,]\d+)?$/

/**
 * The numeric twin of `CreatableComboboxField`, for lengths that may be off the
 * catalog. Form state stays a number; the combobox only ever sees strings, so the
 * value is stringified on the way in and parsed on the way out — the same split
 * `SelectField` uses.
 */
function CreatableNumberComboboxField({
	label,
	options,
	unit,
	placeholder,
	className,
	...props
}: {
	label: string
	options: SelectFieldOption<number>[]
	/** Appended to a typed-in value so `165` reads back as `165 cm`. */
	unit?: string
	placeholder?: string
	className?: string
} & Omit<
	React.ComponentProps<typeof CreatableCombobox>,
	'value' | 'onValueChange' | 'options' | 'label'
>) {
	const field = useFieldContext<number | null>()
	// Memoised because the identity matters, not just the contents: Base UI
	// re-derives the input's text from the selected item, so a fresh array of
	// fresh objects on every render wipes what is being typed, one keystroke at a
	// time. The string-keyed catalogs are module constants and need no such care.
	const stringOptions = React.useMemo(
		() => options.map((option) => ({ value: String(option.value), label: option.label })),
		[options]
	)
	return (
		<div className="flex flex-col gap-2">
			<Label htmlFor={field.name}>{label}</Label>
			<CreatableCombobox
				id={field.name}
				value={field.state.value == null ? '' : String(field.state.value)}
				onValueChange={(value) =>
					// A comma is what a Czech keyboard produces for a half size.
					field.handleChange(value === '' ? null : Number(value.replace(',', '.')))
				}
				onBlur={field.handleBlur}
				options={stringOptions}
				isCustomValueValid={(search) => NUMERIC_INPUT.test(search)}
				placeholder={placeholder ?? 'Vyberte…'}
				emptyText="Nic nenalezeno."
				customValueLabel={(search) => `Použít ${search}${unit ? ` ${unit}` : ''}`}
				className={className ?? 'max-w-48'}
				{...props}
			/>
			<FieldInfo field={field} />
		</div>
	)
}

/**
 * A closed list of numbers, filtered by typing. Boot sizes are a standard scale,
 * so anything off it is a typo rather than a boot — this is built on the plain
 * `Combobox` precisely because nothing here can invent a value.
 */
function NumberComboboxField({
	label,
	options,
	placeholder,
	className,
}: {
	label: string
	options: SelectFieldOption<number>[]
	placeholder?: string
	className?: string
}) {
	const field = useFieldContext<number | null>()
	// Base UI re-derives the input's text from the selected item, so this has to
	// keep a stable identity between renders — a fresh object every time wipes
	// what is being typed, one keystroke at a time.
	const selected = React.useMemo(
		() => options.find((option) => option.value === field.state.value) ?? null,
		[options, field.state.value]
	)
	return (
		<div className="flex flex-col gap-2">
			<Label htmlFor={field.name}>{label}</Label>
			<Combobox
				items={options}
				value={selected}
				onValueChange={(item: SelectFieldOption<number> | null) =>
					field.handleChange(item ? item.value : null)
				}
				isItemEqualToValue={(a: SelectFieldOption<number>, b: SelectFieldOption<number>) =>
					a?.value === b?.value
				}
				openOnInputClick
				autoHighlight
				onOpenChange={(open: boolean) => {
					// The input does not blur on its own when the list closes, so the form
					// is told here instead — that is what marks the field touched.
					if (!open) {
						field.handleBlur()
					}
				}}
			>
				<ComboboxInput
					id={field.name}
					placeholder={placeholder ?? 'Vyberte…'}
					className={className ?? 'max-w-48'}
				/>
				<ComboboxContent>
					<ComboboxEmpty>Nic nenalezeno.</ComboboxEmpty>
					<ComboboxList>
						{(item: SelectFieldOption<number>) => (
							<ComboboxItem key={item.value} value={item}>
								{item.label}
							</ComboboxItem>
						)}
					</ComboboxList>
				</ComboboxContent>
			</Combobox>
			<FieldInfo field={field} />
		</div>
	)
}

export function ComboboxField({
	options,
	label,
	isLoading,
	placeholder,
	disabled,
	className,
}: {
	options: SelectFieldOption[]
	label: string
	isLoading: boolean
	placeholder?: string
	disabled?: boolean
	className?: string
}) {
	const field = useFieldContext<string | null>()

	const selected = options.find((option) => option.value === field.state.value) ?? null

	return (
		<div className="flex flex-col gap-2">
			<Label htmlFor={field.name}>{label}</Label>
			<Combobox
				items={options}
				value={selected}
				disabled={disabled}
				onValueChange={(item: SelectFieldOption | null) =>
					field.handleChange(item ? item.value : null)
				}
				autoHighlight
				onOpenChange={(open: boolean) => {
					// Picking an item with the mouse leaves focus in the input, so the
					// input's own blur never fires — and `FieldInfo` only shows errors
					// once the field is touched.
					if (!open) {
						field.handleBlur()
					}
				}}
			>
				<ComboboxInput
					placeholder={placeholder || 'Vyberte'}
					id={field.name}
					className={className ?? 'w-auto min-w-50 self-start [&_input]:field-sizing-content'}
					showClear
					disabled={disabled}
					onBlur={field.handleBlur}
				/>
				<ComboboxContent className="w-fit">
					{isLoading ? (
						<div className="flex items-center justify-center p-3 text-muted-foreground">
							<LoaderIcon className="animate-spin" />
						</div>
					) : (
						// Only once the options are in — while the query is in flight the
						// list is empty for a reason other than "nothing matches".
						<ComboboxEmpty>Nic nenalezeno</ComboboxEmpty>
					)}
					<ComboboxList>
						{(item) => (
							<ComboboxItem key={item.value} value={item} disabled={item.disabled}>
								{item.content ?? item.label}
							</ComboboxItem>
						)}
					</ComboboxList>
				</ComboboxContent>
			</Combobox>
			<FieldInfo field={field} />
		</div>
	)
}

/**
 * A boolean as a button that stays pressed. For a group of short yes/no flags
 * (e.g. "VIP", "Dětské") a row of these reads better than checkboxes with a
 * label each, and every chip is a full-size touch target.
 */
function ToggleField({ label, className }: { label: string; className?: string }) {
	const field = useFieldContext<boolean>()
	return (
		<Toggle
			id={field.name}
			variant="outline"
			pressed={field.state.value}
			onPressedChange={(pressed) => field.handleChange(pressed)}
			onBlur={field.handleBlur}
			className={cn(
				'h-11 px-4 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:bg-primary/90',
				className
			)}
		>
			{field.state.value && <CheckIcon data-icon="inline-start" />}
			{label}
		</Toggle>
	)
}

/**
 * Pick one of a few options, all visible at once. The same contract as
 * `SelectField` — values are stringified for the UI and mapped back — and, like
 * it, `noneLabel` adds an option that stands for `null` (put last, since "none"
 * is usually the catch-all, e.g. Unisex).
 */
function SegmentedField<TValue extends string | number = string>({
	label,
	options,
	noneLabel,
	className,
}: {
	label: string
	options: SelectFieldOption<TValue>[]
	noneLabel?: string
	className?: string
}) {
	const field = useFieldContext<TValue | null>()
	const labelId = `${field.name}-label`
	const items = [
		...options.map((option) => ({ value: String(option.value), label: option.label })),
		...(noneLabel ? [{ value: NONE_VALUE, label: noneLabel }] : []),
	]
	const current = field.state.value == null ? NONE_VALUE : String(field.state.value)
	return (
		<div className="flex flex-col gap-2">
			<Label id={labelId}>{label}</Label>
			<ToggleGroup
				aria-labelledby={labelId}
				spacing={1}
				value={[current]}
				onValueChange={(value: string[]) => {
					// Pressing the active option again empties the group; the field
					// keeps its value instead of jumping to "none".
					const next = value[0]
					if (next === undefined) return
					if (next === NONE_VALUE) return field.handleChange(null)
					const option = options.find((o) => String(o.value) === next)
					field.handleChange(option ? option.value : null)
				}}
				className={cn('h-11 w-full rounded-full bg-input/50 p-1', className)}
			>
				{items.map((item) => (
					<ToggleGroupItem
						key={item.value}
						value={item.value}
						onBlur={field.handleBlur}
						className="h-9 flex-1 aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:bg-primary/90"
					>
						{item.label}
					</ToggleGroupItem>
				))}
			</ToggleGroup>
			<FieldInfo field={field} />
		</div>
	)
}

/**
 * A labelled group of fields. A real `<fieldset>`, so a screen reader announces
 * the section name when focus enters it.
 */
export function FormSection({
	title,
	children,
	className,
}: {
	title: string
	children: React.ReactNode
	className?: string
}) {
	return (
		<fieldset className={cn('flex min-w-0 flex-col gap-3', className)}>
			{/* Styled like `Label`, with its gap-2 to the control, so it reads as a field label */}
			<legend className="mb-2 text-sm leading-none font-medium">{title}</legend>
			{children}
		</fieldset>
	)
}

function SubscribeButton({
	label,
	disabled = false,
	...props
}: { label: string } & React.ComponentProps<typeof Button>) {
	const form = useFormContext()
	return (
		<form.Subscribe selector={(state) => state.isSubmitting}>
			{(isSubmitting) => (
				// Base UI's Button defaults to type="button", so a submit button has
				// to say so explicitly or the form never submits
				<Button type="submit" disabled={isSubmitting || disabled} {...props}>
					{label}
				</Button>
			)}
		</form.Subscribe>
	)
}

export const { useAppForm, withForm, withFieldGroup } = createFormHook({
	fieldComponents: {
		TextField,
		NumberField,
		CheckboxField,
		ToggleField,
		SegmentedField,
		TextAreaField,
		SelectField,
		CreatableComboboxField,
		CreatableNumberComboboxField,
		NumberComboboxField,
		ComboboxField,
	},
	formComponents: {
		SubscribeButton,
	},
	fieldContext,
	formContext,
})
