import type { NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import { adminNavigation } from "../../components/AdminHeader";
import { AdminLayout } from "../../components/AdminLayout";
import { restrictAuth } from "../../helpers/restrictAuth";

const Admin: NextPage = () => (
  <>
    <Head>
      <title>Admin - Auckland Climate Festival</title>
      <link rel="icon" href="/favicon.ico" />
    </Head>

    <AdminLayout>
      <div className="grid grid-cols-2 gap-x-4">
        {adminNavigation.map(({ name, href }) => (
          <Link key={name} href={href}>
            <div className="cursor-pointer flow-root rounded-lg shadow border px-6 pb-8 hover:bg-yellow-500">
              <p className="mt-8 text-lg font-medium tracking-tight text-gray-900">
                {name}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </AdminLayout>
  </>
);

export const getServerSideProps = restrictAuth();
export default Admin;
