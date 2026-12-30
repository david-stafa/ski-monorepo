# Ski Blažek

A ski and snowboard rental shop's back office: equipment inventory, fittings, and the reservations that hand that equipment out to customers.

## Language

**Season**:
The shop's year, running from 1 May to 30 April. The stock check (inventura) and seasonal reservations are both counted against it.
_Avoid_: Winter season, ski season, year

**Seasonal reservation**:
A reservation where the customer keeps the equipment for the rest of the Season, until the season return deadline. Staff decide this with the customer; it is not implied by how long the dates are.
_Avoid_: Season rental, long-term rental

**Regular reservation**:
Any reservation that is not a seasonal reservation, however long its dates are.
_Avoid_: Short-term reservation, non-seasonal reservation, normal reservation

**Season return deadline**:
The date seasonal equipment is due back, currently the end of March in the Season.
_Avoid_: Season end

**Equipment item**:
One physical piece the shop owns and rents out: a pair of skis, a snowboard, a pair of ski or snowboard boots, or a helmet. Two pieces of the same brand and model are two equipment items.
_Avoid_: Product, article, stock unit

**Article number**:
The number that tells pieces of one type apart. On boots and helmets it is on a sticker, and staff look them up by it. Boots are numbered separately for each whole size, so `26.86` is the 86th size-26 boot, and a 26.5 counts as a 26. Skis and snowboards have a number only in the app: nothing on them carries it.
_Avoid_: ID, serial number, code

**Identity**:
What staff look a piece up by in the store: the length for skis and snowboards, the article number for boots and helmets. It comes first wherever a piece is shown.
_Avoid_: Label, main attribute

**Property**:
Something about a piece that helps staff choose the right one and that they can filter the lists by ("Vlastnosti"): gender, kids, older, VIP, BOA or built-in goggles. It says what the piece is, never what has to be done with it, so it is not a Status or a Flag. Only what applies is shown.
_Avoid_: Flag, attribute, badge

**Unisex**:
Equipment with no gender set, which is most of the stock. It is the absence of a property, so nothing is shown for it.
_Avoid_: Neutral, universal

**Stock check**:
The yearly count (inventura) in which staff tick off every piece they find. A piece is checked when it was ticked, or added, in the current Season, so everything becomes unchecked again on 1 May.
_Avoid_: Audit, inventory count

**Archived**:
Equipment the shop no longer rents out. It keeps its reservation history but cannot be reserved, and its article number is free for another piece. It can be made active again; if its number has been taken in the meantime, it gets a new one. The code calls it `retired`. The opposite is Active.
_Avoid_: Deactivated, disabled

**Deleted**:
Equipment removed for good, for pieces entered by mistake. Only a piece that has never been on a reservation can be deleted; any other is archived.
_Avoid_: Archived, removed

**Reservation item**:
One piece of equipment booked for one person in a reservation. It is the unit the shop actually handles: each item is prepared, picked up and returned on its own.
_Avoid_: Booking, line, rental item

**Status**:
Where a reservation item, a person or a reservation is in its lifecycle: Booked → Prepared → Picked up → Returned, or Cancelled. Every reservation item passes through each status in order, never skipping one (a walk-in is still Prepared before it is Picked up). Staff may step an item back one status to undo a mistake. Cancelled is final: there is no way back from it.
_Avoid_: Stage, state, phase

**Booked**:
The equipment is promised to the customer for the dates, but nothing has been done with it yet.

**Prepared**:
The equipment is ready to hand over, with nothing left to do at the counter: taken off the shelf, bindings adjusted, serviced.
_Avoid_: Ready, set aside

**Picked up**:
The customer has taken the equipment out of the shop.
_Avoid_: Handed out, rented, issued

**Returned**:
The equipment is back in the shop. Returned equipment can be booked again immediately, even if the customer brought it back before the reservation's end date.

**Cancelled**:
The equipment will not go out on this reservation. Only something that is still Booked or Prepared can be cancelled. Once the equipment has been picked up, it can only end as Returned, even if it comes back early.
_Avoid_: Deleted, removed

**Flag**:
Something staff have to act on, worked out from the status and the reservation's dates: Prep today, Late prep, Missed pickup or Overdue. A flag always implies the status, so it is shown instead of it.
_Avoid_: Warning, alert, tag

**Overdue**:
A reservation item still Picked up after its reservation's end date has passed. On the end date itself the item is due, not overdue; it becomes overdue the next day. A person with no reservation items (renting only accessories) is overdue on the same terms, since their accessories are still out. A person or reservation is overdue when any of its items or people is, so one child's skis still out keep the whole family overdue after the parents have returned theirs. Seasonal reservations follow the same rule, since their end date is the season return deadline. Equipment that was never picked up is not overdue; it is a Late prep or a Missed pickup instead.
_Avoid_: Late, past due, unreturned

**Prep today**:
A reservation item still Booked on its reservation's start date: it has to be prepared today. The next day it becomes a Late prep. Rolls up like Overdue: a person or reservation is Prep today when any of its items or people is, and a person renting only accessories counts when they are still Booked themselves.

**Late prep**:
A reservation item still Booked after its reservation's start date has passed. It stays a Late prep until staff prepare it or cancel it, even once the reservation's end date has passed too. Rolls up like Overdue.
_Avoid_: Unprepared, overdue prep

**Missed pickup**:
A reservation item still Prepared after its reservation's start date has passed: it was ready, but the customer has not taken it. On the start date itself it is not missed yet. It stays a Missed pickup until staff hand it over or cancel it, even once the reservation's end date has passed too. Rolls up like Overdue, so a family where one child's skis were never collected is a Missed pickup even while the parents' gear is out, and can be Overdue at the same time.
_Avoid_: No-show, overdue pickup

**Rolled-up status**:
A person's status is worked out from their reservation items, and a reservation's status from its people: it is the least advanced status among the ones not cancelled. A family where one ski has not been picked up yet is not Picked up. A person with no reservation items (someone renting only accessories) has no items to work it out from, so staff move that person through the statuses directly. A person or reservation becomes Cancelled only when staff cancel it, never because everything under it happens to be cancelled.
_Avoid_: Overall status, summary status

**Accessories**:
Poles, goggles, back protection and ski or boot covers rented to a person. They have no status of their own; they go out and come back with the person.
_Avoid_: Extras, add-ons

**Counter pages**:
The three lists staff work through at the counter, one for each step: Příprava (to prepare), Výdej (to hand out) and Vrácení (to take back). Each shows one week, plus whatever is still waiting from before it, and moves items only by its own step.
_Avoid_: Sheets, queues
