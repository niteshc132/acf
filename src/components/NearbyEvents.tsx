import Image from "next/image";
import Link from "next/link";
import { Event, useGetRelatedEvents } from "../server/supabase/tables/event";
import { Organisation } from "../server/supabase/tables/organisation";
import { useRouter } from "next/router";
import clsx from "clsx";
import { removeHTMLTags } from "../helpers/removeHTML";
import { useFavoritesStore } from "../helpers/useFavouritesStore";
import { FavouriteIconEmpty, FavouriteIconFilled } from "./FavouriteIcon";

const NearbyEvent = ({ event }: { event: Event }) => {
  const favoritesStore = useFavoritesStore();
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
    <div>
      <div className={clsx("relative aspect-square")}>
        <div>
          <Link href={`/2023-programme/${event.slug}`}>
            {event.image_url && event.image_url !== "" ? (
              <Image
                src={event.image_url}
                alt=""
                fill
                className="object-cover  "
              />
            ) : (
              <div className="bg-[#FDEE7A] w-full h-full"></div>
            )}
          </Link>

          {event.featured || event.free ? (
            <div
              className={clsx(
                "z-99 absolute top-3 left-0 drop-shadow-xl h-[34px] bg-black text-white text-center text-[18px] font-fraktion font-medium uppercase  border-l-0 flex items-center justify-center ",
                event.featured ? "w-[120px]" : "w-[75px]",
              )}
            >
              {event.featured ? "featured" : "free"}
            </div>
          ) : null}
        </div>
      </div>

      <div className="pt-4 w-[83%] -translate-y-28 p-4 bg-white z-10 md:-mb-28 -mb-14 h-[275px]">
        <div
          className="w-8 h-8 z-99 absolute -right-[53px] top-32  justify-end drop-shadow-xl"
          onClick={() => favoritesStore.toggleFavourite(event.slug)}
        >
          {favoritesStore.items.includes(event.slug) ? (
            <FavouriteIconFilled />
          ) : (
            <FavouriteIconEmpty />
          )}
        </div>
        <Link href={`/2023-programme/${event.slug}`}>
          <div className="text-[16px] leading-5 tracking-[-1.2%px] font-extrabold font-fraktion">
            {event.startDate && (
              <span>
                {event.startDate.split("-")[2]}.{event.startDate.split("-")[1]}.
                {event.startDate.split("-")[0]?.slice(2, 4)}
              </span>
            )}
            {event.endDate && event.startDate !== event.endDate && (
              <>
                {" — "}
                {event.endDate.split("-")[2]}.{event.endDate.split("-")[1]}.
                {event.endDate.split("-")[0]?.slice(2, 4)}
              </>
            )}
          </div>
          <div className="font-semibold line-clamp-3 text-[27px] tracking-[-0.82px] leading-9 font-fraktion ">
            {event.title}
          </div>
          <div
            className={clsx(
              "pt-4 font-normal leading-[20px] text-[#221F20] line-clamp-5 font-fraktion text-[16px] tracking-[-0.012em]",
              event?.title.length < 50 ? "lg:line-clamp-[7]" : "",
              event?.title.length < 28 ? "lg:line-clamp-[9]" : "",
            )}
          >
            {removeHTMLTags(event?.description)}
          </div>
        </Link>
      </div>
    </div>
  );
};

export const NearbyEvents = ({ year }: { year: 2022 | 2023 }) => {
  const router = useRouter();
  const { data: events } = useGetRelatedEvents(2023);

  let eventsToShow = (events ?? []).map((item, i) => {
    const slug = router.query.slug;
    if (slug === item.slug) return null;
    return item;
  });
  eventsToShow = eventsToShow.filter((item) => item);
  if (eventsToShow.length > 3) {
    eventsToShow.pop();
  }

  return (
    <div className="pt-16 font-fraktion">
      <div className="flex justify-between py-10">
        <div className="text-3xl font-light">You may also like</div>
        <Link
          href={year === 2023 ? "/events" : "/2023-programme"}
          className="pt-3 font-semibold text-lg text-[#68A5D9] hover:text-brown-500 uppercase"
        >
          SEE FULL PROGRAMME
        </Link>
      </div>
      <div className="py-6 lg:pt-0 lg:grid lg:grid-cols-3 lg:gap-4">
        {eventsToShow.map((item, i) => (
          <NearbyEvent key={i} event={item} />
        ))}
      </div>
    </div>
  );
};
