import type { NextPage } from "next";
import Head from "next/head";
import { AdminLayout } from "../../../components/AdminLayout";
import { AdminOrganisations } from "../../../components/AdminOrganisations";
import { restrictAuth } from "../../../helpers/restrictAuth";
import { useGetOrganisations } from "../../../server/supabase/tables/organisation";

const AdminEventsPage: NextPage = () => {
  const { data: organisations } = useGetOrganisations();

  return (
    <>
      <Head>
        <title>Admin - Auckland Climate Festival</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <AdminLayout>
        <AdminOrganisations organisations={organisations} />
      </AdminLayout>
    </>
  );
};

export const getServerSideProps = restrictAuth();
export default AdminEventsPage;
