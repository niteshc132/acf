import type { NextPage } from "next";
import Head from "next/head";
import { AdminLayout } from "../../../components/AdminLayout";
import { AdminEventUpsert } from "../../../components/AdminEventUpsert";
import { restrictAuth } from "../../../helpers/restrictAuth";

const EventCreate: NextPage = () => (
  <>
    <Head>
      <title>Admin - Auckland Climate Festival</title>
      <link rel="icon" href="/favicon.ico" />
    </Head>

    <AdminLayout>
      <AdminEventUpsert action="create" />
    </AdminLayout>
  </>
);

export const getServerSideProps = restrictAuth();
export default EventCreate;
