import { GetServerSideProps } from "next";
import { supabase } from "../server/supabase/client";

interface Props {
  disallowAuthorized?: boolean;
}

export const restrictAuth = (props?: Props) => {
  const getServerSideProps: GetServerSideProps = async (context) => {
    const { req } = context;
    const { user } = await supabase.auth.api.getUserByCookie(req);

    const redirectAuthorized = props?.disallowAuthorized;
    if (!user && !redirectAuthorized) {
      return {
        props: {},
        redirect: { destination: "/admin/login", permanent: false },
      };
    }

    if (user && redirectAuthorized) {
      return {
        props: {},
        redirect: { destination: "/admin", permanent: false },
      };
    }

    return {
      props: {},
    };
  };
  return getServerSideProps;
};
