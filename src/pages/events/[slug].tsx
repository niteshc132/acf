import type { GetServerSideProps, NextPage } from "next";
import { Event, getEventBySlug } from "../../server/supabase/tables/event";
import { EventDetails } from "../../components/EventDetails";

const EventPage: NextPage<{ event: Event }> = ({ event }) => {
  return <EventDetails event={event} />;
};

export default EventPage;

export const getServerSideProps: GetServerSideProps = async ({
  params,
}: any) => {
  if (!params.slug) {
    return {
      notFound: true,
    };
  }
  const data = await getEventBySlug(params.slug);
  return {
    props: {
      event: data,
    },
  };
};
