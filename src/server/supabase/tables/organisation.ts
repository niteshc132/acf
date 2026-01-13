import { useMutation, useQuery } from "react-query";
import { supabase } from "../client";

type NextQueryParam = string | string[] | undefined;

export interface Organisation {
  id: number;
  title: string;
  image_url: string;
}

export interface UpsertOrganisationProps {
  id?: number;
  title?: string;
  image_url?: string;
}

interface DeleteOrganisationProps {
  id: number;
}

const getOrganisation = async (organisationId: NextQueryParam) => {
  const { data, error } = await supabase
    .from<Organisation>("organisations")
    .select("*")
    .eq("id", +organisationId!)
    .single();

  if (error) throw error;
  return data;
};

export const useGetOrganisation = (organisationId: NextQueryParam) => {
  return useQuery(
    `organisation-${organisationId}`,
    () => getOrganisation(organisationId),
    {
      enabled: !!organisationId,
    },
  );
};

const getOrganisations = async () => {
  const { error, data } = await supabase
    .from<Organisation>("organisations")
    .select("*")
    .order("title");
  if (error) throw error;
  return data;
};

export const useGetOrganisations = () => {
  return useQuery("organisation-list", () => getOrganisations());
};

const updateOrganisation = async (props: UpsertOrganisationProps) => {
  const { error } = await supabase
    .from("organisations")
    .update([{ ...props, id: undefined }])
    .eq("id", props.id);
  if (error) throw error;
};

export const useUpdateOrganisation = () => {
  return useMutation((props: UpsertOrganisationProps) =>
    updateOrganisation(props),
  );
};

const createOrganisation = async (props: UpsertOrganisationProps) => {
  const newProps = props;
  newProps.id = undefined;
  const { error, data } = await supabase
    .from<Organisation>("organisations")
    .insert(newProps);
  if (error) throw error;
  return data;
};

export const useCreateOrganisation = () => {
  return useMutation((props: UpsertOrganisationProps) =>
    createOrganisation(props),
  );
};

const deleteOrganisation = async ({ id }: DeleteOrganisationProps) => {
  const result = await supabase.from("organisations").delete().match({ id });
  if (result.error) throw result.error;
  return result.data;
};

export const useDeleteOrganisation = () => {
  return useMutation((props: DeleteOrganisationProps) =>
    deleteOrganisation(props),
  );
};
