import Link from "next/link";
import { useState } from "react";
import { useQueryClient } from "react-query";
import {
  useCreateEventOrganisation,
  useDeleteEventOrganisation,
} from "../server/supabase/tables/event_organisations";
import { Organisation } from "../server/supabase/tables/organisation";
import { AdminEventAssignOrganisation } from "./AdminEventAssignOrganisation";

export const AdminEventOrganisations = ({
  eventId,
  organisations,
}: {
  eventId: number;
  organisations: Organisation[] | undefined;
}) => {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const createEventOrganisationMutation = useCreateEventOrganisation();
  const deleteEventOrganisationMutation = useDeleteEventOrganisation();

  const handleClose = async (organisationId?: number) => {
    if (organisationId) {
      const organisation = organisations?.find((o) => o.id === organisationId);
      const options = {
        event_id: eventId,
        organisation_id: organisationId,
      };
      if (organisation) {
        await deleteEventOrganisationMutation.mutateAsync(options);
      } else {
        await createEventOrganisationMutation.mutateAsync(options);
      }

      queryClient.invalidateQueries([`event-${eventId}`]);
    }
    setOpen(false);
  };

  return (
    <div>
      <AdminEventAssignOrganisation open={open} onClose={handleClose} />
      <div className="sm:flex sm:items-center pt-10">
        <div className="sm:flex-auto">
          <h1 className="text-xl font-semibold text-gray-900">Organisations</h1>
          <p className="mt-2 text-sm text-gray-700">
            A list of all the event organisations.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <button
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-yellow-500 px-4 py-2 text-sm font-medium shadow-sm hover:bg-brown-500 hover:text-white sm:w-auto"
            onClick={() => setOpen(true)}
          >
            Manage organisation
          </button>
        </div>
      </div>
      <div className="mt-8 flex flex-col">
        <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      scope="col"
                      className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                    >
                      Title
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {organisations?.map((organisation) => (
                    <Link
                      key={organisation.id}
                      href={`/admin/organisations/${organisation.id}`}
                    >
                      <tr key={organisation.id} className="cursor-pointer">
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          {organisation.title}
                        </td>
                      </tr>
                    </Link>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
