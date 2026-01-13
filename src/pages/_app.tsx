import { AuthChangeEvent, Session } from "@supabase/supabase-js";
import type { AppType } from "next/dist/shared/lib/utils";
import { useRouter } from "next/router";
import { useEffect } from "react";

import "../styles/globals.css";
import "../styles/fraktion.css";
import "../styles/fraktionMono.css";

import "../styles/neueHaas.css";
import "../styles/pitchSans.css";
import { QueryClient, QueryClientProvider } from "react-query";
import { Toaster } from "react-hot-toast";
import { supabase } from "../server/supabase/client";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

const MyApp: AppType<any> = ({
  Component,
  pageProps: { session, ...pageProps },
}) => {
  const router = useRouter();

  const updateSupabaseCookie = async (
    event: AuthChangeEvent,
    session: Session | null,
  ) => {
    let apiUrl = "/api/auth/set";
    if (event === "SIGNED_OUT") {
      apiUrl = "/api/auth/remove";
    }

    await fetch(apiUrl, {
      method: "POST",
      headers: new Headers({ "Content-Type": "application/json" }),
      credentials: "same-origin",
      body: JSON.stringify({ event, session }),
    });

    if (event === "SIGNED_OUT") {
      router.replace("/");
      return;
    }
    if (router.asPath === "/login") {
      router.replace("/");
    }
  };

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        updateSupabaseCookie(event, session);
      },
    );

    return () => {
      authListener?.unsubscribe();
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <div className="max-w-[1300px] mx-auto">
        <Component {...pageProps} />
      </div>
    </QueryClientProvider>
  );
};

export default MyApp;
