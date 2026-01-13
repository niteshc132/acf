import type { NextPage } from "next";
import Head from "next/head";
import { AdminLayout } from "../../../components/AdminLayout";
import { AdminOrganisationUpsert } from "../../../components/AdminOrganisationUpsert";
import { restrictAuth } from "../../../helpers/restrictAuth";

const EventCreate: NextPage = () => (
  <>
    <Head>
      <title>Admin - Auckland Climate Festival</title>
      <link rel="icon" href="/favicon.ico" />
    </Head>

    <AdminLayout>
      <AdminOrganisationUpsert action="create" />
    </AdminLayout>
  </>
);

export const getServerSideProps = restrictAuth();
export default EventCreate;
