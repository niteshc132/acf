import type { NextPage } from "next";
import Head from "next/head";
import { AdminEvents } from "../../../components/AdminEvents";
import { AdminLayout } from "../../../components/AdminLayout";
import { restrictAuth } from "../../../helpers/restrictAuth";
import { useGetAdminEvents } from "../../../server/supabase/tables/event";

const AdminEventsPage: NextPage = () => {
  const { data: events } = useGetAdminEvents();

  return (
    <>
      <Head>
        <title>Admin - Auckland Climate Festival</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <AdminLayout>
        <AdminEvents events={events} />
      </AdminLayout>
    </>
  );
};

export const getServerSideProps = restrictAuth();
export default AdminEventsPage;
