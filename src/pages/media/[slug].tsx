import type { GetServerSideProps, NextPage } from "next";
import { Event, getEventBySlug } from "../../server/supabase/tables/event";
import { Organisation } from "../../server/supabase/tables/organisation";
import Image from "next/image";
import { EventDescription } from "../../components/EventDescription";
import { Layout } from "../../components/Layout";
import VideoPlayer from "../../components/VideoPlayer";
import { useEffect, useState } from "react";
import { NextSeo } from "next-seo";
import { NearbyMedia } from "../../components/NearbyMedia";

const MediaPage: NextPage<{ event: Event }> = ({ event }) => {
  const [isSSR, setIsSSR] = useState(true);

  useEffect(() => {
    setIsSSR(false);
  }, []);
  const organisations: Organisation[] = [];
  if (event.event_organisations) {
    const event_orgs = event.event_organisations.sort(
      (a, b) => Date.parse(a.created_at) - Date.parse(b.created_at),
    );
    event_orgs.forEach((eventOrg) => {
      organisations.push(eventOrg.organisations);
    });
  }

  const title = `${event.title} - Auckland Climate Festival`;

  return (
    <>
      <NextSeo
        title={title}
        openGraph={{
          type: "website",
          title: title,
          images: [
            {
              url: event.image_url,
              width: 800,
              height: 600,
              alt: "Og Image Alt",
            },
          ],
        }}
      />

      <Layout>
        <div className="px-2 md:px-4 lg:px-8 pb-32 max-w-6xl mx-auto">
          <div className="pt-8 lg:mr-20 w-full">
            <div className="w-full aspect-video">
              <VideoPlayer url={event.videoUrl} />
            </div>
            <h1 className="text-4xl lg:text-5xl font-light pt-6 lg:pt-8 tracking-tight">
              {event.title}
            </h1>
            {!isSSR && (
              <EventDescription description={event.videoDescription} />
            )}

            {/* <div className="pt-20 font-semibold text-sm lg:text-base">
              FILES
            </div>
            <div className="grid grid-cols-3">
              {event.files.map((file, index) => (
                <a
                  key={index.toString()}
                  rel="noopener noreferrer"
                  target="_blank"
                  href={file}
                  className="flex flex-col justify-center items-center cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-20 w-20 mx-auto text-gray-400"
                    fill="currentColor"
                    stroke="white"
                    viewBox="0 0 114.31 122.88"
                  >
                    <title>download-file</title>
                    <path d="M69.88,71.65h35.78a8.68,8.68,0,0,1,8.65,8.66v33.92a8.67,8.67,0,0,1-8.65,8.65H69.88a8.67,8.67,0,0,1-8.65-8.65V80.31a8.68,8.68,0,0,1,8.65-8.66ZM26.26,78.12a3.35,3.35,0,0,1-3.17-3.46,3.29,3.29,0,0,1,3.17-3.45H42.9a3.34,3.34,0,0,1,3.17,3.45,3.29,3.29,0,0,1-3.17,3.46Zm75.19-18.46h-7V8.1a1.17,1.17,0,0,0-.33-.82A1.2,1.2,0,0,0,93.34,7H8.06a1.15,1.15,0,0,0-.82.33,1.13,1.13,0,0,0-.33.82v96.35a1.13,1.13,0,0,0,1.15,1.16H45.17v7H8.1A8.16,8.16,0,0,1,0,104.45V8.1A7.93,7.93,0,0,1,2.39,2.39,8,8,0,0,1,8.1,0H93.39A7.92,7.92,0,0,1,99.1,2.39a8,8,0,0,1,2.39,5.71c0,39.79,0-9.25,0,51.56ZM26.22,33.12a3.36,3.36,0,0,1-3.17-3.46,3.3,3.3,0,0,1,3.17-3.46H75.14a3.35,3.35,0,0,1,3.17,3.46,3.3,3.3,0,0,1-3.17,3.46Zm0,22.5a3.36,3.36,0,0,1-3.17-3.46,3.29,3.29,0,0,1,3.17-3.45H75.14a3.34,3.34,0,0,1,3.17,3.45,3.29,3.29,0,0,1-3.17,3.46Zm74,39.25a2.44,2.44,0,0,1,2.08,1c1.1,1.64-.4,3.27-1.43,4.41-3,3.23-9.61,9.08-11.07,10.79a2.39,2.39,0,0,1-3.76,0c-1.51-1.75-8.53-8-11.33-11.1-1-1.09-2.18-2.58-1.16-4.1a2.45,2.45,0,0,1,2.08-1H80.9V85.48a3,3,0,0,1,2.95-3h8.22a3,3,0,0,1,3,3v9.39Z" />
                  </svg>
                  <div className="text-sm text-gray-500 mt-5">
                    File {index + 1}
                  </div>
                </a>
              ))}
            </div> */}

            <div className="pt-20 font-semibold text-sm lg:text-base">
              BROUGHT TO YOU BY
            </div>
            <div className="pt-10 grid grid-cols-4  gap-x-2 lg:gap-x-4">
              {organisations.map((org) => (
                <div className="h-full" key={org.id}>
                  <Image
                    src={org.image_url}
                    alt=""
                    width={50}
                    height={50}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
          <NearbyMedia />
        </div>
      </Layout>
    </>
  );
};

export default MediaPage;

export const getServerSideProps: GetServerSideProps = async ({
  params,
}: any) => {
  if (!params.slug) {
    return {
      notFound: true,
    };
  }
  const data = await getEventBySlug(params.slug);
  return {
    props: {
      event: data,
    },
  };
};
