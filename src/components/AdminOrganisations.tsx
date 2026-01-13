import Image from "next/image";
import Link from "next/link";
import { Organisation } from "../server/supabase/tables/organisation";

export const AdminOrganisations = ({
  organisations,
}: {
  organisations: Organisation[] | undefined;
}) => {
  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-xl font-semibold text-gray-900">Organisations</h1>
          <p className="mt-2 text-sm text-gray-700">
            A list of all the organisations.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <Link
            href="/admin/organisations/create"
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-yellow-500 px-4 py-2 text-sm font-medium shadow-sm hover:bg-brown-500 hover:text-white sm:w-auto"
          >
            Add organisation
          </Link>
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
                    <th
                      scope="col"
                      className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                    >
                      Image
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
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                          <Image
                            src={organisation.image_url}
                            alt={organisation.title}
                            className="object-contain h-[40px] w-[40px]"
                          />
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
