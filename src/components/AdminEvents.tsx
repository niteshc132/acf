import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Event } from "../server/supabase/tables/event";
import { CSVExportButton } from "./CSVExportButton";
export const AdminEvents = ({ events }: { events: Event[] | undefined }) => {
  const [filterYear, setFilterYear] = useState(2023);

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-xl font-semibold text-gray-900">Events</h1>
          <p className="mt-2 text-sm text-gray-700">
            A list of all the events.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex md:space-x-2">
          <div>
            <select
              onChange={(e) => setFilterYear(+e.target.value)}
              className="rounded-md"
              defaultValue={2023}
            >
              <option value="0">All</option>
              <option value="2022">2022</option>
              <option value="2023">2023</option>
            </select>
          </div>
          <Link
            href="/admin/events/create"
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-yellow-500 px-4 py-2 text-sm font-medium shadow-sm hover:bg-brown-500 hover:text-white sm:w-auto"
          >
            Add event
          </Link>
          <CSVExportButton events={events} />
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
                      Event Details
                    </th>
                  </tr>
                </thead>

                <tbody className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {events
                    ?.filter((event) => {
                      if (!filterYear) return true;
                      const eventYear = new Date(event.startDate).getFullYear();
                      return eventYear === filterYear;
                    })
                    .sort((a, b) => a.title.localeCompare(b.title))
                    .map((event) => (
                      <Link
                        href={`/admin/events/${event.id}`}
                        key={event.id}
                        className="relative flex items-center space-x-3 rounded-lg border border-gray-300 bg-white px-6 py-5 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 hover:border-gray-400"
                      >
                        <div className="flex-shrink-0">
                          {event.image_url && (
                            <Image
                              className="h-20 w-20 rounded-md"
                              src={event.image_url}
                              width={50}
                              height={50}
                              alt=""
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <span
                            className="absolute inset-0"
                            aria-hidden="true"
                          />
                          <p className="text-sm font-medium text-gray-900">
                            {event.title}
                          </p>
                          <p className="truncate text-sm space-x-3 text-gray-500">
                            {/* {event.role} */}
                            {event?.event_organisations?.map((eventOrgs) => (
                              <span
                                className=""
                                key={eventOrgs.organisations.title}
                              >
                                {eventOrgs.organisations.title}
                              </span>
                            ))}
                          </p>
                        </div>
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
