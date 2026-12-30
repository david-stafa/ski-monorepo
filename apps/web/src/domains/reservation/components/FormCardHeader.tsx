/** The top of a card in the reservation form. */
export const FormCardHeader = ({ children }: { children: React.ReactNode }) => (
	<div className="flex min-h-14 items-center gap-3 border-b bg-muted/40 px-3 py-2 md:px-4">
		{children}
	</div>
)
