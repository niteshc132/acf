import Image from "next/image";
import Link from "next/link";
import { Event, useGetRelatedMedia } from "../server/supabase/tables/event";
import { Organisation } from "../server/supabase/tables/organisation";

export const NearbyMedia = () => {
  const { data: events } = useGetRelatedMedia();
  const renderEvent = (event: Event) => {
    if (!event) {
      return <div />;
    }

    const organisations: Organisation[] = [];
    if (event && event.event_organisations) {
      const event_orgs = event.event_organisations.sort(
        (a, b) => Date.parse(a.created_at) - Date.parse(b.created_at),
      );
      event_orgs.forEach((eventOrg) => {
        organisations.push(eventOrg.organisations);
      });
    }

    return (
      <Link href={`/media/${event.slug}`}>
        <div className="relative aspect-square">
          {event?.image_url && event.image_url !== "" && (
            <Image src={event.image_url} alt="" fill className="object-cover" />
          )}
        </div>
        <div className="pt-6">
          <div className="flex justify-between">
            <div className="text-sm font-bold tracking-widest">
              {event?.startDate && (
                <span>
                  {event.startDate.split("-")[2]}.
                  {event.startDate.split("-")[1]}.
                  {event.startDate.split("-")[0]}
                </span>
              )}
              {event?.endDate && event?.startDate !== event?.endDate && (
                <>
                  {" - "}
                  {event.endDate.split("-")[2]}.{event.endDate.split("-")[1]}.
                  {event.endDate.split("-")[0]}
                </>
              )}
            </div>
            <Image
              src="/arrow-right.svg"
              alt="right arrow"
              width={20}
              height={20}
            />
          </div>
          <div className="pt-4 pb-2 font-light text-3xl tracking-tighter uppercase">
            {event?.title}
          </div>
          <div className="text-sm lg:text-base font-medium leading-tight tracking-tight text-gray-400 pb-6 lg:pb-0">
            {organisations.map((org) => org.title).join(" | ")}
          </div>
        </div>
        {/* </a> */}
      </Link>
    );
  };

  return (
    <div className="pt-16">
      <div className="flex justify-between py-10">
        <div className="text-3xl font-light">Other media</div>
        <Link
          href="/media"
          className="pt-3 font-semibold text-sm lg:text-base hover:text-brown-500"
        >
          SEE ALL MEDIA
        </Link>
      </div>
      <div className="pt-6 lg:pt-0 lg:grid lg:grid-cols-3 lg:gap-4">
        {events?.map((item, i) => (
          <div key={i}>{item && renderEvent(item)}</div>
        ))}
      </div>
    </div>
  );
};
