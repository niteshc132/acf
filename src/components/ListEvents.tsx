import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Filters } from "./EventFilters";
import {
  useGetEventsByFilters,
  useGetFeaturedEvents,
} from "../server/supabase/tables/event";
import { formatDate } from "../helpers/formatDate";
import Head from "next/head";
import { Layout } from "./Layout";
import Link from "next/link";
import { Events } from "./Events";

export const ListEvents = ({ year }: { year: 2022 | 2023 }) => {
  const router = useRouter();
  const {
    keyword,
    startDate,
    endDate,
    accessibility,
    eventType,
    eventFormat,
    eventTopicArea,
    eventCatchment,
  } = router.query;
  const [filters, setFilters] = useState<Filters | null>(null);
  const [page, setPage] = useState(1);
  const { data, isFetching, refetch } = useGetEventsByFilters(
    filters,
    page,
    year,
  );
  const {
    data: featuredEvents,
    isFetching: isFetchingFeatured,
    refetch: refetchFeatured,
  } = useGetFeaturedEvents(year);

  useEffect(() => {
    const queryParams: any = {};

    if (Object.keys(router.query).length) {
      if (keyword) {
        queryParams.keyword = keyword;
      }
      if (startDate) {
        queryParams.startDate = startDate;
      }
      if (endDate) {
        queryParams.endDate = endDate;
      }
      if (accessibility?.length) {
        queryParams.accessibility = (accessibility as string)?.split(",");
      }
      if (eventType?.length) {
        queryParams.eventType = (eventType as string)?.split(",");
      }
      if (eventCatchment?.length) {
        queryParams.eventCatchment = (eventCatchment as string)?.split(",");
      }
      if (eventTopicArea?.length) {
        queryParams.eventTopicArea = (eventTopicArea as string)?.split(",");
      }

      if (eventFormat?.length) {
        queryParams.eventFormat = (eventFormat as string)?.split(",");
      }
    }
    setFilters(queryParams);
  }, [router.query]);

  useEffect(() => {
    setPage(1);
    refetch();
    document
      ?.getElementById("programme")
      ?.scrollIntoView({ behavior: "smooth" });
  }, [filters, refetch]);

  useEffect(() => {
    refetch();
    document
      ?.getElementById("programme")
      ?.scrollIntoView({ behavior: "smooth" });
  }, [page]);

  const filtersChanged = (filters: Filters | null): void => {
    const queryParams: any = {};

    if (filters?.keyword) {
      queryParams.keyword = filters.keyword;
    }

    if (filters?.startDate) {
      queryParams.startDate = formatDate(filters?.startDate);
    }

    if (filters?.endDate) {
      queryParams.endDate = formatDate(filters.endDate);
    }

    if (filters?.accessibility?.length) {
      queryParams.accessibility = filters.accessibility.join(",");
    }

    if (filters?.eventType?.length) {
      queryParams.eventType = filters.eventType.join(",");
    }

    if (filters?.eventCatchment?.length) {
      queryParams.eventCatchment = filters.eventCatchment.join(",");
    }
    if (filters?.eventTopicArea?.length) {
      queryParams.eventTopicArea = filters.eventTopicArea.join(",");
    }

    if (filters?.eventFormat?.length) {
      queryParams.eventFormat = filters.eventFormat.join(",");
    }

    router.replace(
      {
        pathname: "",
        query: queryParams,
      },
      undefined,
      {
        shallow: true,
      },
    );
  };

  const events = data || [];

  return (
    <>
      <Head>
        <title>Upcoming Events - Auckland Climate Festival</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        <div className="font-fraktion pb-24 pt-6">
          <h1 className="text-4xl lg:text-5xl text-[#68A5D9] font-bold">
            Programme <br className="md:hidden" />
            <span className="font-extralight md:pl-4">Te Hootaka</span>
          </h1>
          <p className="pt-12 text-xl max-w-full font-fraktion font-light leading-6 tracking-wide">
            Join us for a month full of climate action with a programme of{" "}
            <span className="font-semibold">
              150+ events.
              <br className="md:hidden" />
            </span>
            <br /> Browse the initial release of programmed events and{" "}
            <Link
              target="_blank"
              href="https://www.linkedin.com/company/auckland-climate-festival/"
            >
              <span className="underline text-[#68A5D9] font-bold">
                stay tuned
              </span>
            </Link>{" "}
            for announcements of listed events to come!
          </p>
          <Events
            events={events}
            featured={featuredEvents}
            filtersChanges={(filters) => filtersChanged(filters)}
            filters={filters}
            page={page}
            onPageChange={setPage}
          />

          {isFetching && <div className="py-10">Loading...</div>}
        </div>
      </Layout>
    </>
  );
};
