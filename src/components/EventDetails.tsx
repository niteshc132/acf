import {
  faAudioDescription,
  faBraille,
  faEyeLowVision,
  faSignLanguage,
  faWheelchair,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import toast from "react-hot-toast";
import { EventDescription } from "./EventDescription";
import { Layout } from "./Layout";
import { NearbyEvents } from "./NearbyEvents";
import { Event, EventAccessibility } from "../server/supabase/tables/event";
import { Organisation } from "../server/supabase/tables/organisation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NextSeo } from "next-seo";
import { moons } from "../helpers/moons";

const infoButton = [
  {
    title: "Sign up to our mailing list",
    desc: "Subscribe to our newsletter to keep up to date with Auckland Climate Festival news, announcements and information.",
    button: "Subscribe",
  },
  {
    title: "Join our community",
    desc: "Interested in hosting an event for the Festival? Join the ACF Hub to connect, collaborate and koorero with others.",
    button: "Sign up",
  },
];

export const EventDetails = ({ event }: { event: Event }) => {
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

  const onShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Auckland Climate Festival",
        text: "Checkout this event on ACF!",
        url: `http://aucklandclimatefestival.co.nz/${event?.slug}`,
      });
    } else {
      navigator.clipboard.writeText(
        `http://aucklandclimatefestival.co.nz/${event?.slug}`,
      );
      toast.success("Copied to clipboard");
    }
  };

  const isAccessibilityChecked = () =>
    Object.values(EventAccessibility).some(
      (accessibility) => event && event[accessibility],
    );

  const title = `${event.title} - Auckland Climate Festival`;
  const moonIndex = moons.findIndex((moon) => moon.date === event.startDate);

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
        <div className="pb-16">
          <div className="lg:grid lg:grid-cols-2 lg:space-x-12">
            <div className="lg:mr-20">
              <div className="relative aspect-square lg:hidden">
                {event.image_url && event.image_url !== "" && (
                  <Image
                    src={event.image_url}
                    alt=""
                    fill
                    className="object-cover"
                  />
                )}
              </div>
              <div
                className="font-medium text-sm lg:text-base tracking-widest leading-4 pt-3 uppercase"
                dangerouslySetInnerHTML={{
                  __html:
                    organisations
                      .map((org) => org.title)
                      .join("&nbsp&nbsp|&nbsp&nbsp") ?? "",
                }}
              />
              <h1 className="text-4xl lg:text-5xl font-light pt-6 lg:pt-8 tracking-tight">
                {event.title}
              </h1>
              {!isSSR && <EventDescription description={event.description} />}
              <div className="pt-20 font-semibold text-sm lg:text-base">
                BROUGHT TO YOU BY
              </div>
              <div className="pt-10 grid grid-cols-4 gap-x-2 lg:gap-x-4">
                {organisations.map((org) => (
                  <div className="h-full" key={org.id}>
                    <Image
                      src={org.image_url}
                      alt=""
                      width={500}
                      height={500}
                      className="object-contain w-full h-full"
                    />
                  </div>
                ))}
              </div>
              {/* <div className="pt-20 font-semibold text-sm lg:text-base">
                LOCATION
              </div>
              <div className="pt-10 h-[600px]">
                {event && (
                  <MapboxDetail longitude={event.lng} latitude={event.lat} />
                )}
              </div> */}
            </div>
            <div className="flex flex-col space-y-[20px]">
              <div className="relative aspect-square hidden lg:block">
                {event.image_url && event.image_url !== "" && (
                  <Image
                    src={event.image_url}
                    alt=""
                    fill
                    className="object-cover"
                  />
                )}
              </div>
              {/* NOTE: divide-y is to fix a bug */}
              <div className=" overflow-hidden ">
                <div className="flex gap-4 flex-col lg:flex-row font-neueHaas font-semibold text-sm">
                  {event.more_information && event.more_information !== "" && (
                    <Link href={event.more_information}>
                      <p className="w-fit border-2 px-8 max-h-12 hover:bg-gray-100 cursor-pointer border-black py-3 justify-center rounded-full  ">
                        More information
                      </p>
                    </Link>
                  )}
                  {event.register && event.register !== "" && (
                    <Link href={event.register}>
                      <p className="w-fit border-2 max-h-12 px-8 hover:bg-gray-100 cursor-pointer border-black py-3 justify-center rounded-full">
                        Register
                      </p>
                    </Link>
                  )}
                  {event.email && event.email !== "" && (
                    <Link href={`mailto:${event.email}`}>
                      <p className="w-fit max-h-12 border-2 px-8 hover:bg-gray-100 cursor-pointer border-black py-3 justify-center rounded-full">
                        RSVP
                      </p>
                    </Link>
                  )}
                  <button
                    className="w-fit max-h-12 border-2 px-8 hover:bg-gray-100 cursor-pointer border-black py-3 justify-center rounded-full"
                    onClick={() => onShare()}
                  >
                    Share
                  </button>
                </div>
              </div>

              <div className="py-[20px] grid grid-cols-1 lg:grid-cols-2 border-y-[1.5px] border-black">
                <div className="lg:flex lg:space-x-6">
                  <div className="text-2xl lg:text-3xl font-light pt-4 lg:pt-0 pr-5">
                    <div className="font-bold text-base uppercase">Date</div>
                    <div>
                      {event.startDate && (
                        <span>
                          {event.startDate.split("-")[2]}.
                          {event.startDate.split("-")[1]}.
                          {event.startDate.split("-")[0]?.slice(2, 4)}
                        </span>
                      )}
                      {event.endDate && event?.startDate !== event?.endDate && (
                        <>
                          {" — "}
                          {event.endDate.split("-")[2]}.
                          {event.endDate.split("-")[1]}.
                          {event.endDate.split("-")[0]?.slice(2, 4)}
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="lg:flex lg:space-x-6 pt-6 lg:pt-0">
                  <div className="text-2xl lg:text-3xl font-light pt-4 lg:pt-0">
                    <div className="font-bold text-base uppercase">Time</div>
                    {event.time}
                  </div>
                </div>
              </div>

              {/* NOTE: divide-y is to fix a bug */}
              <div className="divide-y-[1.5px] divide-black ">
                <div className="pb-[20px]">
                  <div className="font-bold uppercase divide-y-0 ">
                    Location
                  </div>

                  <div className="border-b-1 border-black lg:flex lg:space-x-6 items-start">
                    <div
                      className="html-p space-y-4 text-2xl lg:text-3xl font-light pt-4 lg:pt-0"
                      dangerouslySetInnerHTML={{ __html: event.location ?? "" }}
                    />
                  </div>
                </div>
                <div className="py-[20px] grid grid-cols-1 lg:grid-cols-2">
                  {moonIndex != -1 && (
                    <div className="lg:flex lg:space-x-6">
                      <div className="text-2xl lg:text-3xl font-light pt-4 lg:pt-0">
                        <div className="font-bold text-base uppercase">
                          MARAMATAKA
                        </div>
                        <span className="flex items-center gap-x-3">
                          <svg
                            width="26"
                            height="26"
                            viewBox="0 0 26 26"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d={moons[moonIndex]?.p1} fill="#000000" />
                            <path d={moons[moonIndex]?.p2} fill="#000000" />
                            <path d={moons[moonIndex]?.p3} fill="#000000" />
                          </svg>
                          {moons[moonIndex]?.name}
                        </span>
                      </div>
                    </div>
                  )}

                  {event.catchment && (
                    <div className="lg:flex lg:space-x-6 pt-6 lg:pt-0">
                      <div className="text-2xl lg:text-3xl font-light pt-4 lg:pt-0">
                        <div className="font-bold text-base uppercase">
                          CATCHMENT
                        </div>
                        {event.catchment}
                      </div>
                    </div>
                  )}
                </div>
                {isAccessibilityChecked() && (
                  <div className="pt-[20px] ">
                    <div className="font-bold uppercase">Accessibility</div>
                    {event.braille_resources && (
                      <div className="w-fit py-4">
                        <FontAwesomeIcon
                          icon={faBraille}
                          className="h-12 w-12"
                          aria-hidden="true"
                        />
                        <div className="text-center">Braille</div>
                      </div>
                    )}
                    {event.audio_described_event && (
                      <div className="w-fit py-4">
                        <FontAwesomeIcon
                          icon={faAudioDescription}
                          className="h-12 w-12"
                          aria-hidden="true"
                        />
                        <div className="text-center">Audio Described Event</div>
                      </div>
                    )}
                    {event.visual_event && (
                      <div className="w-fit py-4">
                        <FontAwesomeIcon
                          icon={faEyeLowVision}
                          className="h-12 w-12"
                          aria-hidden="true"
                        />
                        <div className="text-center">Visual Event</div>
                      </div>
                    )}
                    {event.sign_language_interpretation && (
                      <div className="w-fit py-4">
                        <FontAwesomeIcon
                          icon={faSignLanguage}
                          className="h-12 w-12"
                          aria-hidden="true"
                        />
                        <div className="text-center">Sign Language</div>
                      </div>
                    )}
                    {event.wheelchair_friendly_event && (
                      <div className="w-fit py-4">
                        <FontAwesomeIcon
                          icon={faWheelchair}
                          className="h-12 w-12"
                          aria-hidden="true"
                        />
                        <div className="text-center">Wheel Chair Friendly</div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
          <NearbyEvents year={2023} />
          <div className="grid grid-cols-1 gap-y-10 gap-x-6 lg:mx-0 lg:grid-cols-2 font-fraktion ">
            {infoButton.map((info, i) => (
              <div
                key={i}
                className="bg-pink-500 text-brown-500 max-w-[650px] p-8 mx-auto"
              >
                <div className="flex-none font-semibold text-4xl">
                  {info.title}
                </div>
                <div className="mt-8 md:mt-28 grid md:grid-cols-3">
                  <div className="text-base md:text-xl lg:text-2xl pb-4 md:pb-8 col-span-2">
                    {info.desc}
                  </div>
                  <div className="items-end flex pb-4 md:pb-10">
                    <Link
                      href="https://aucklandclimatefestival.co.nz/join-mailing-list-2/"
                      className="border-brown-500 border-2 rounded-full px-8 md:px-7 xl:px-11  py-2 md:py-3 text-xl md:text-2xl cursor-pointer hover:bg-brown-500 hover:text-pink-500 duration-300 col-span-1"
                    >
                      {info.button}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Layout>
    </>
  );
};
