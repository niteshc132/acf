import { useMutation } from "react-query";
import { supabase } from "../client";

export interface EventOrganisationProps {
  event_id: number;
  organisation_id: number;
}

const createEventOrganisation = async (props: EventOrganisationProps) => {
  const { error, data } = await supabase
    .from("event_organisations")
    .insert([props]);
  if (error) throw error;
  return data;
};

export const useCreateEventOrganisation = () => {
  return useMutation((props: EventOrganisationProps) =>
    createEventOrganisation(props),
  );
};

const deleteEventOrganisation = async ({
  event_id,
  organisation_id,
}: EventOrganisationProps) => {
  const result = await supabase
    .from("event_organisations")
    .delete()
    .match({ event_id, organisation_id });
  if (result.error) throw result.error;
  return result.data;
};

export const useDeleteEventOrganisation = () => {
  return useMutation((props: EventOrganisationProps) =>
    deleteEventOrganisation(props),
  );
};
