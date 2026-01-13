import Link from "next/link";
import { useRouter } from "next/router";
import { FormEvent, useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  UpsertOrganisationProps,
  Organisation,
  useCreateOrganisation,
  useUpdateOrganisation,
} from "../server/supabase/tables/organisation";
import { v4 as uuidv4 } from "uuid";
import { supabase } from "../server/supabase/client";
import Image from "next/image";
import { useQueryClient } from "react-query";

export const AdminOrganisationUpsert = ({
  action,
  organisation,
}: {
  action: "create" | "update";
  organisation?: Organisation | null | undefined;
}) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [state, setState] = useState<UpsertOrganisationProps>({
    id: 0,
    title: "",
    image_url: "",
  });

  useEffect(() => {
    if (!organisation) return;
    setState({
      id: organisation.id,
      title: organisation.title,
      image_url: organisation.image_url,
    });
  }, [organisation]);

  const createOrganisationMutation = useCreateOrganisation();
  const updateOrganisationMutation = useUpdateOrganisation();

  const handleAction = async () => {
    if (!state.title || state.title.length < 1) throw "Please enter a title";
    const options = {
      ...state,
    };
    if (action === "create") {
      const data = await createOrganisationMutation.mutateAsync(options);
      queryClient.invalidateQueries([
        "organisation-list",
        `organisation-${state.id}`,
      ]);
      if (data[0]) {
        const url = `/admin/organisations/${data[0].id}`;
        router.push(url);
      }
    }
    if (action === "update") {
      await updateOrganisationMutation.mutateAsync(options);
      queryClient.invalidateQueries([
        "organisation-list",
        `organisation-${state.id}`,
      ]);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.promise(handleAction(), {
      loading: "Loading",
      success: "Organisation upserted!",
      error: (err) => err?.message ?? "Something went wrong",
    });
  };

  const uploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files.length) {
      throw "Please select a particular file to upload!!";
    }
    const file = e.target.files[0]!;
    const fileExt = file.name.split(".").pop();
    const fileName = `${uuidv4()}.${fileExt}`;
    const { error } = await supabase.storage
      .from("organisations")
      .upload(fileName, file);
    if (error) throw error;
    const { publicURL, error: publicURLError } = supabase.storage
      .from("organisations")
      .getPublicUrl(fileName);
    if (publicURLError) throw publicURLError?.message;
    if (action === "create") {
      setState({
        ...state,
        image_url: publicURL!,
      });
    } else {
      await updateOrganisationMutation.mutateAsync({
        id: state.id,
        image_url: publicURL!,
      });
    }
  };

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    toast.promise(uploadImage(e), {
      loading: "Loading",
      success: () => {
        router.reload();
        return "Image updated";
      },
      error: (err) => err?.message ?? err,
    });
  };

  return (
    <form
      className="space-y-8 divide-y divide-gray-200"
      onSubmit={handleSubmit}
    >
      <div className="space-y-8 divide-y divide-gray-200 sm:space-y-5">
        <div>
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Organisation
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              This information will be display on save.
            </p>
          </div>

          <div className="mt-6 sm:mt-5 space-y-6 sm:space-y-5">
            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                Title
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm">
                  <input
                    type="text"
                    name="title"
                    id="title"
                    className="flex-1 block w-full focus:ring-yellow-500 focus:border-yellow-500 min-w-0 rounded-md sm:text-sm border-gray-300"
                    value={state.title}
                    onChange={(e) =>
                      setState({ ...state, title: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            {action === "update" && (
              <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
                <label
                  htmlFor="file-upload"
                  className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
                >
                  Image
                </label>
                <div className="mt-1 sm:mt-0 sm:col-span-2">
                  <div className="max-w-lg flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                      {(!state.image_url || state.image_url === "") && (
                        <svg
                          className="mx-auto h-12 w-12 text-gray-400"
                          stroke="currentColor"
                          fill="none"
                          viewBox="0 0 48 48"
                          aria-hidden="true"
                        >
                          <path
                            d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                      {state.image_url && state.image_url !== "" && (
                        <Image
                          src={state?.image_url ?? ""}
                          alt=""
                          className="object-cover h-[48px] w-[48px]"
                        />
                      )}
                      <div className="flex text-sm text-gray-600">
                        <label
                          htmlFor="file-upload"
                          className="relative cursor-pointer bg-white rounded-md font-medium text-yellow-600 hover:text-yellow-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-yellow-500"
                        >
                          <span>Upload a file</span>
                          <input
                            id="file-upload"
                            name="file-upload"
                            type="file"
                            className="sr-only"
                            onChange={handleUploadImage}
                          />
                        </label>
                      </div>
                      <p className="text-xs text-gray-500">PNG, JPG, GIF</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="pt-5">
        <div className="flex justify-end">
          <Link
            href="/admin"
            className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md hover:text-white bg-yellow-500 hover:bg-brown-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
          >
            Save
          </button>
        </div>
      </div>
    </form>
  );
};
