import { getToday } from "../utils/helpers";
import supabase from "./supabase";
import { PAGE_SIZE } from "../utils/constants";

export async function createBookingWithGuest({ guest, booking }) {
  const { data: cabin, error: cabinError } = await supabase
    .from("cabins")
    .select("id, maxCapacity, regularPrice, discount")
    .eq("id", booking.cabinId)
    .single();
  if (cabinError) throw new Error("Cabin could not be found");

  const start = new Date(booking.startDate);
  const end = new Date(booking.endDate);
  const numNights = Math.round((end - start) / 86400000);
  if (numNights < 1) throw new Error("End date must be after start date");
  if (+booking.numGuests > cabin.maxCapacity)
    throw new Error(`This cabin allows at most ${cabin.maxCapacity} guests`);

  const { data: conflicts, error: conflictError } = await supabase
    .from("bookings")
    .select("id")
    .eq("cabinId", booking.cabinId)
    .lt("startDate", end.toISOString())
    .gt("endDate", start.toISOString())
    .limit(1);
  if (conflictError) throw new Error("Cabin availability could not be checked");
  if (conflicts.length)
    throw new Error("This cabin is already booked for the selected dates");

  const { data: settings, error: settingsError } = await supabase
    .from("settings")
    .select("minBookingLength, maxBookingLength, breakfastPrice")
    .single();
  if (settingsError) throw new Error("Hotel settings could not be loaded");
  if (numNights < settings.minBookingLength || numNights > settings.maxBookingLength)
    throw new Error(`Stay must be ${settings.minBookingLength}-${settings.maxBookingLength} nights`);

  const { data: guestRows, error: guestError } = await supabase
    .from("guests")
    .select("*")
    .ilike("email", guest.email.trim())
    .order("id", { ascending: true })
    .limit(1);
  let guestRow = guestRows?.[0];
  let createdGuest = false;
  if (guestError) throw new Error(`Guest lookup failed: ${guestError.message}`);
  if (!guestRow) {
    const result = await supabase
      .from("guests")
      .insert({ ...guest, email: guest.email.trim().toLowerCase() })
      .select()
      .single();
    if (result.error)
      throw new Error(`Guest could not be created: ${result.error.message}`);
    guestRow = result.data;
    createdGuest = true;
  }

  const cabinPrice = numNights * (cabin.regularPrice - cabin.discount);
  const extrasPrice = booking.hasBreakfast
    ? numNights * settings.breakfastPrice * +booking.numGuests
    : 0;
  const { data, error } = await supabase
    .from("bookings")
    .insert({
      ...booking,
      numGuests: +booking.numGuests,
      hasBreakfast: Boolean(booking.hasBreakfast),
      guestId: guestRow.id,
      numNights,
      cabinPrice,
      extrasPrice,
      totalPrice: cabinPrice + extrasPrice,
      status: "unconfirmed",
      isPaid: false,
    })
    .select()
    .single();
  if (error) {
    if (createdGuest) await supabase.from("guests").delete().eq("id", guestRow.id);
    throw new Error("Booking could not be created");
  }
  return data;
}

export async function getBookings({ filter, sortBy, page }) {
  let query = supabase
    .from("bookings")
    .select(
      "id, created_at, startDate, endDate, numNights, numGuests, status, totalPrice, cabins(name), guests(fullName, email)",
      { count: "exact" }
    );

  // FILTER
  if (filter) query = query[filter.method || "eq"](filter.field, filter.value);

  // SORT
  if (sortBy)
    query = query.order(sortBy.field, {
      ascending: sortBy.direction === "asc",
    });

  if (page) {
    const from = (page - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;
    query = query.range(from, to);
  }

  const { data, error, count } = await query;

  if (error) {
    console.error(error);
    throw new Error("Bookings could not be loaded");
  }

  return { data, count };
}

export async function getBooking(id) {
  const { data, error } = await supabase
    .from("bookings")
    .select("*, cabins(*), guests(*)")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking not found");
  }

  return data;
}

// Returns all BOOKINGS that are were created after the given date. Useful to get bookings created in the last 30 days, for example.
// date: ISOString
export async function getBookingsAfterDate(date) {
  const { data, error } = await supabase
    .from("bookings")
    .select("created_at, totalPrice, extrasPrice")
    .gte("created_at", date)
    .lte("created_at", getToday({ end: true }));

  if (error) {
    console.error(error);
    throw new Error("Bookings could not get loaded");
  }

  return data;
}

// Returns all STAYS that are were created after the given date
export async function getStaysAfterDate(date) {
  const { data, error } = await supabase
    .from("bookings")
    .select("*, guests(fullName)")
    .gte("startDate", date)
    .lte("startDate", getToday());

  if (error) {
    console.error(error);
    throw new Error("Bookings could not get loaded");
  }

  return data;
}

// Activity means that there is a check in or a check out today
export async function getStaysTodayActivity() {
  const { data, error } = await supabase
    .from("bookings")
    .select("*, guests(fullName, nationality, countryFlag)")
    .or(
      `and(status.eq.unconfirmed,startDate.eq.${getToday()}),and(status.eq.checked-in,endDate.eq.${getToday()})`
    )
    .order("created_at");

  // Equivalent to this. But by querying this, we only download the data we actually need, otherwise we would need ALL bookings ever created
  // (stay.status === 'unconfirmed' && isToday(new Date(stay.startDate))) ||
  // (stay.status === 'checked-in' && isToday(new Date(stay.endDate)))

  if (error) {
    console.error(error);
    throw new Error("Bookings could not get loaded");
  }
  return data;
}

export async function updateBooking(id, obj) {
  const { data, error } = await supabase
    .from("bookings")
    .update(obj)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be updated");
  }
  return data;
}

export async function deleteBooking(id) {
  // REMEMBER RLS POLICIES
  const { data, error } = await supabase.from("bookings").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Booking could not be deleted");
  }
  return data;
}
