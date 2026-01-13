import type { NextPage } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import { AdminLayout } from "../../../components/AdminLayout";
import { AdminOrganisationUpsert } from "../../../components/AdminOrganisationUpsert";
import { restrictAuth } from "../../../helpers/restrictAuth";
import { useGetOrganisation } from "../../../server/supabase/tables/organisation";

const OrganisationUpdate: NextPage = () => {
  const router = useRouter();

  const { data: organisation } = useGetOrganisation(router?.query?.id);

  return (
    <>
      <Head>
        <title>Admin - Auckland Climate Festival</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <AdminLayout>
        <AdminOrganisationUpsert action="update" organisation={organisation} />
      </AdminLayout>
    </>
  );
};

export const getServerSideProps = restrictAuth();
export default OrganisationUpdate;
