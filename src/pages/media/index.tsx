import type { NextPage } from "next";
import Head from "next/head";
import { useGetMediaByFilters } from "../../server/supabase/tables/event";
import { Videos } from "../../components/Videos";
import { Layout } from "../../components/Layout";

const AdminMediaPage: NextPage = () => {
  const { data: events } = useGetMediaByFilters(1);

  return (
    <>
      <Head>
        <title>2022 Highlights - Auckland Climate Festival</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        <div className="px-2 md:px-4 lg:px-8 py-24">
          <h1 className="text-4xl lg:text-5xl text-brown-500 font-bold">
            2022 Highlights
          </h1>
          <p className="pt-12 pb-12 text-xl max-w-4xl font-neueHaas font-light leading-6 tracking-wide">
            Auckland Climate Festival 2022 was held from 1 - 31 October,
            bringing together 125+ in-person and virtual events, initiatives and
            activations focused on driving climate action. If you missed an
            event, we&apos;ve compiled a selection of videos, photo highlights
            and resources for you to enjoy.
          </p>

          <Videos
            events={events}
            page={1}
            onPageChange={() => {
              console.log("w");
            }}
          />
        </div>
      </Layout>
    </>
  );
};

export default AdminMediaPage;
