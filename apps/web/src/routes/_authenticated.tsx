import { Button } from '@ski-blazek/ui/components/button'
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from '@ski-blazek/ui/components/collapsible'
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarHeader,
	SidebarInset,
	SidebarMenu,
	SidebarMenuAction,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarMenuSub,
	SidebarMenuSubButton,
	SidebarMenuSubItem,
	SidebarProvider,
	SidebarRail,
	SidebarTrigger,
} from '@ski-blazek/ui/components/sidebar'
import { cn } from '@ski-blazek/ui/lib/utils'
import { createFileRoute, Link, Outlet, redirect, useRouteContext } from '@tanstack/react-router'
import {
	CalendarDays,
	CalendarRangeIcon,
	ChevronDown,
	ClipboardCheckIcon,
	Footprints,
	FootprintsIcon,
	HardHat,
	ListIcon,
	Mountain,
	MountainSnowIcon,
	Package,
	PackageCheckIcon,
	PackageOpenIcon,
	PlusCircleIcon,
	Snowflake,
} from 'lucide-react'
import { UserMenu } from '~/components/ui/UserMenu'

export const Route = createFileRoute('/_authenticated')({
	beforeLoad: async ({ location, context }) => {
		if (!context.user) {
			throw redirect({
				to: '/',
				search: {
					redirect: location.href,
				},
			})
		}
	},
	component: AuthenticatedLayout,
})

// `data-status` is set by the router's Link on the page you are on
const activeLinkClass =
	'data-[status=active]:bg-primary/10 data-[status=active]:font-medium data-[status=active]:text-primary dark:data-[status=active]:bg-primary/60 dark:data-[status=active]:text-primary-foreground data-[status=active]:[&>svg]:text-current'

// the form has its own blue button, for saving
const quietOnFormClass =
	'data-[status=active]:border-border data-[status=active]:bg-background data-[status=active]:text-foreground data-[status=active]:hover:bg-muted'

function AuthenticatedLayout() {
	return (
		<SidebarProvider>
			<AppSidebar />
			<SidebarInset>
				<header className="flex h-12 items-center justify-between gap-2 border-b px-2 md:hidden">
					<SidebarTrigger />
					<UserMenu />
				</header>
				<div className="flex flex-1 flex-col gap-4 p-2 md:p-4">
					<Outlet />
				</div>
			</SidebarInset>
		</SidebarProvider>
	)
}

export function AppSidebar() {
	const { user } = useRouteContext({ from: '__root__' })
	return (
		<Sidebar collapsible="offcanvas" variant="inset">
			<SidebarHeader>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton tooltip="Ski Blažek" render={<Link to="/dashboard" />}>
							<Mountain />
							<span>Ski Blažek</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarHeader>

			<SidebarContent>
				<SidebarGroup>
					<SidebarGroupContent>
						<SidebarMenu>
							<SidebarMenuSubItem>
								<Button
									className={cn('mb-1 w-full', quietOnFormClass)}
									variant="default"
									size="default"
									nativeButton={false}
									render={<Link to="/reservation/create" />}
								>
									<PlusCircleIcon />
									<span>Vytvořit rezervaci</span>
								</Button>
							</SidebarMenuSubItem>
							<SidebarMenuItem>
								<SidebarMenuButton
									tooltip="Týdenní přehled"
									className={activeLinkClass}
									render={<Link to="/dashboard" />}
								>
									<CalendarRangeIcon />
									<span>Týdenní přehled</span>
								</SidebarMenuButton>
							</SidebarMenuItem>
							<Collapsible defaultOpen className="group/collapsible">
								<SidebarMenuItem>
									<SidebarMenuButton
										tooltip="Rezervace"
										render={<Link to="/reservation" className="w-full" />}
									>
										<CalendarDays />
										<span>Rezervace</span>
									</SidebarMenuButton>

									<CollapsibleTrigger
										render={
											<SidebarMenuAction className="transition-transform aria-expanded:rotate-180" />
										}
									>
										<ChevronDown />
										<span className="sr-only">Přepnout</span>
									</CollapsibleTrigger>

									<CollapsibleContent>
										<SidebarMenuSub>
											<SidebarMenuSubItem>
												<SidebarMenuSubButton
													className={activeLinkClass}
													render={
														<Link
															to="/reservation"
															activeOptions={{ exact: true, includeSearch: false }}
														/>
													}
												>
													<ListIcon />
													<span>Přehled</span>
												</SidebarMenuSubButton>
											</SidebarMenuSubItem>
											<SidebarMenuSubItem>
												<SidebarMenuSubButton
													className={activeLinkClass}
													render={<Link to="/reservation/prep" />}
												>
													<ClipboardCheckIcon />
													<span>Příprava</span>
												</SidebarMenuSubButton>
											</SidebarMenuSubItem>
											<SidebarMenuSubItem>
												<SidebarMenuSubButton
													className={activeLinkClass}
													render={<Link to="/reservation/pick-up" />}
												>
													<PackageCheckIcon />
													<span>Výdej</span>
												</SidebarMenuSubButton>
											</SidebarMenuSubItem>
											<SidebarMenuSubItem>
												<SidebarMenuSubButton
													className={activeLinkClass}
													render={<Link to="/reservation/return" />}
												>
													<PackageOpenIcon />
													<span>Vrácení</span>
												</SidebarMenuSubButton>
											</SidebarMenuSubItem>
										</SidebarMenuSub>
									</CollapsibleContent>
								</SidebarMenuItem>
							</Collapsible>

							<Collapsible defaultOpen className="group/collapsible">
								<SidebarMenuItem>
									<SidebarMenuButton
										tooltip="Vybavení"
										render={<Link to="/equipment" className="w-full" />}
									>
										<Package />
										<span>Vybavení</span>
									</SidebarMenuButton>

									<CollapsibleTrigger
										render={
											<SidebarMenuAction className="transition-transform aria-expanded:rotate-180" />
										}
									>
										<ChevronDown />
										<span className="sr-only">Přepnout</span>
									</CollapsibleTrigger>

									<CollapsibleContent>
										<SidebarMenuSub>
											<SidebarMenuSubItem>
												<SidebarMenuSubButton
													className={activeLinkClass}
													render={<Link to="/equipment/ski" />}
												>
													<MountainSnowIcon />
													<span>Lyže</span>
												</SidebarMenuSubButton>
											</SidebarMenuSubItem>
											<SidebarMenuSubItem>
												<SidebarMenuSubButton
													className={activeLinkClass}
													render={<Link to="/equipment/ski-boot" />}
												>
													<Footprints />
													<span>Lyžařské boty</span>
												</SidebarMenuSubButton>
											</SidebarMenuSubItem>
											<SidebarMenuSubItem>
												<SidebarMenuSubButton
													className={activeLinkClass}
													render={<Link to="/equipment/snowboard" />}
												>
													<Snowflake />
													<span>Snowboardy</span>
												</SidebarMenuSubButton>
											</SidebarMenuSubItem>
											<SidebarMenuSubItem>
												<SidebarMenuSubButton
													className={activeLinkClass}
													render={<Link to="/equipment/snowboard-boot" />}
												>
													<FootprintsIcon />
													<span>Snowboardové boty</span>
												</SidebarMenuSubButton>
											</SidebarMenuSubItem>
											<SidebarMenuSubItem>
												<SidebarMenuSubButton
													className={activeLinkClass}
													render={<Link to="/equipment/helmet" />}
												>
													<HardHat />
													<span>Helmy</span>
												</SidebarMenuSubButton>
											</SidebarMenuSubItem>
										</SidebarMenuSub>
									</CollapsibleContent>
								</SidebarMenuItem>
							</Collapsible>
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
			</SidebarContent>

			<SidebarFooter>
				<SidebarMenu>
					<SidebarMenuItem className="flex items-center gap-2 overflow-hidden p-1 group-data-[collapsible=icon]:p-0">
						<UserMenu />
						<span className="truncate text-sm group-data-[collapsible=icon]:hidden">
							{user?.name || user?.email || 'Uživatel'}
						</span>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarFooter>
			<SidebarRail />
		</Sidebar>
	)
}
