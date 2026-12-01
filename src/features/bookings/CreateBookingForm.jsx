import { useForm } from "react-hook-form";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import Button from "../../ui/Button";
import Spinner from "../../ui/Spinner";
import { useCabins } from "../cabins/useCabins";
import { useCreateBooking } from "./useCreateBooking";
import { countries } from "../../data/countries";

function CreateBookingForm({ onCloseModal }) {
  const { cabins = [], isLoading } = useCabins();
  const { createBooking, isCreating } = useCreateBooking();
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  if (isLoading) return <Spinner />;

  function onSubmit(data) {
    const { fullName, email, countryCode, nationalID, ...booking } = data;
    const country = countries.find((item) => item.code === countryCode);
    createBooking(
      {
        guest: {
          fullName,
          email,
          nationality: country?.name || "",
          nationalID,
          countryFlag: country?.flagUrl || "",
        },
        booking: { ...booking, cabinId: +booking.cabinId },
      },
      { onSuccess: () => { reset(); onCloseModal?.(); } }
    );
  }

  return (
    <Form type="modal" onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Guest full name" error={errors.fullName?.message}>
        <Input id="fullName" disabled={isCreating} {...register("fullName", { required: "Guest name is required" })} />
      </FormRow>
      <FormRow label="Guest email" error={errors.email?.message}>
        <Input id="email" type="email" disabled={isCreating} {...register("email", { required: "Email is required", pattern: { value: /\S+@\S+\.\S+/, message: "Enter a valid email" } })} />
      </FormRow>
      <FormRow label="Country" error={errors.countryCode?.message}>
        <Input as="select" id="countryCode" disabled={isCreating} {...register("countryCode", { required: "Choose a country" })}>
          <option value="">Choose a country</option>
          {countries.map((country) => (
            <option key={country.code} value={country.code}>
              {country.emoji} {country.name}
            </option>
          ))}
        </Input>
      </FormRow>
      <FormRow label="National ID">
        <Input id="nationalID" disabled={isCreating} {...register("nationalID")} />
      </FormRow>
      <FormRow label="Cabin" error={errors.cabinId?.message}>
        <Input as="select" id="cabinId" disabled={isCreating} {...register("cabinId", { required: "Choose a cabin" })}>
          <option value="">Choose a cabin</option>
          {cabins.map((cabin) => <option key={cabin.id} value={cabin.id}>Cabin {cabin.name} — max {cabin.maxCapacity}</option>)}
        </Input>
      </FormRow>
      <FormRow label="Start date" error={errors.startDate?.message}>
        <Input id="startDate" type="date" min={new Date().toISOString().slice(0, 10)} disabled={isCreating} {...register("startDate", { required: "Start date is required" })} />
      </FormRow>
      <FormRow label="End date" error={errors.endDate?.message}>
        <Input id="endDate" type="date" disabled={isCreating} {...register("endDate", { required: "End date is required" })} />
      </FormRow>
      <FormRow label="Number of guests" error={errors.numGuests?.message}>
        <Input id="numGuests" type="number" min="1" disabled={isCreating} {...register("numGuests", { required: "Number of guests is required", min: { value: 1, message: "At least one guest" } })} />
      </FormRow>
      <FormRow label="Breakfast">
        <Input id="hasBreakfast" type="checkbox" disabled={isCreating} {...register("hasBreakfast")} />
      </FormRow>
      <FormRow label="Observations">
        <Input id="observations" disabled={isCreating} {...register("observations")} />
      </FormRow>
      <FormRow>
        <Button type="button" variation="secondary" onClick={onCloseModal} disabled={isCreating}>Cancel</Button>
        <Button disabled={isCreating}>{isCreating ? "Creating..." : "Create booking"}</Button>
      </FormRow>
    </Form>
  );
}

export default CreateBookingForm;
