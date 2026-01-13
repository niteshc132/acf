import type { NextPage } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import { AdminLayout } from "../../../components/AdminLayout";
import { AdminEventUpsert } from "../../../components/AdminEventUpsert";
import { useGetEvent } from "../../../server/supabase/tables/event";
import { AdminEventOrganisations } from "../../../components/AdminEventOrganisations";
import { Organisation } from "../../../server/supabase/tables/organisation";
import Link from "next/link";
import { restrictAuth } from "../../../helpers/restrictAuth";

const EventUpdate: NextPage = () => {
  const router = useRouter();

  const { data: event } = useGetEvent(router?.query?.id);

  const organisations: Organisation[] = [];
  if (event && event.event_organisations) {
    const event_orgs = event.event_organisations.sort(
      (a, b) => Date.parse(a.created_at) - Date.parse(b.created_at),
    );
    event_orgs.forEach((eventOrg) => {
      organisations.push(eventOrg.organisations);
    });
  }

  return (
    <>
      <Head>
        <title>Admin - Auckland Climate Festival</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <AdminLayout>
        <div className="flex justify-end gap-2">
          <Link
            href={`/media/${event?.slug}`}
            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md hover:text-white bg-yellow-500 hover:bg-brown-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
          >
            VideoURL
          </Link>
          <Link
            href={`/events/${event?.slug}`}
            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md hover:text-white bg-yellow-500 hover:bg-brown-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
          >
            Preview
          </Link>
        </div>
        <AdminEventUpsert action="update" event={event} />
        <AdminEventOrganisations
          organisations={organisations}
          eventId={event?.id ?? 0}
        />
      </AdminLayout>
    </>
  );
};

export const getServerSideProps = restrictAuth();
export default EventUpdate;
