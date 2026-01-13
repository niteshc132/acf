import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { ListEvent } from "../server/supabase/tables/event";
import { EventFilters, Filters } from "./EventFilters";
import { useState } from "react";
import { ChevronRight } from "./ChevronRight";
import { ChevronLeft } from "./ChevronLeft";
import { ExploreEvents } from "./ExploreEvents";
import { useFavoritesStore } from "../helpers/useFavouritesStore";
import { removeHTMLTags } from "../helpers/removeHTML";
import { FavouriteIconEmpty, FavouriteIconFilled } from "./FavouriteIcon";

export const ImageCard = ({
  event,
  isGridView,
}: {
  event: ListEvent;
  isGridView: boolean;
}) => {
  return (
    <div
      className={clsx(
        "relative aspect-square",
        !isGridView && "min-w-[240px] max-h-[450px]",
      )}
    >
      <div>
        <Link
          href={`/2023-programme/${event.slug}`}
          className={clsx(!isGridView && "flex")}
        >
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
  );
};

const EventCard = ({
  event,
  isGridView,
}: {
  event: ListEvent;
  isGridView: boolean;
}) => {
  const favoritesStore = useFavoritesStore();

  return (
    <div className={clsx(!isGridView ? "pb-5" : "")}>
      {isGridView && <ImageCard event={event} isGridView />}
      <div className={clsx("hover:text-[#999]", !isGridView && "flex z-10")}>
        {!isGridView && <ImageCard event={event} isGridView={!isGridView} />}
        <div
          className={clsx(
            "pt-4 w-[83%] p-4 bg-white z-10 h-[275px]",
            !isGridView ? "-translate-y-0" : "-translate-y-28 -mb-10",
          )}
        >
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
            <div className="text-[16px] leading-5 tracking-[-0.2px] font-extrabold font-fraktion">
              {event?.startdate && (
                <span>
                  {event.startdate.split("-")[2]}.
                  {event.startdate.split("-")[1]}.
                  {event.startdate.split("-")[0]?.slice(2, 4)}
                </span>
              )}
              {event?.enddate && event?.startdate !== event?.enddate && (
                <>
                  {" — "}
                  {event.enddate.split("-")[2]}.{event.enddate.split("-")[1]}.
                  {event.enddate.split("-")[0]?.slice(2, 4)}
                </>
              )}
            </div>
            <div
              className={clsx(
                "font-semibold line-clamp-3 text-[27px] tracking-[-0.82px] leading-9 font-fraktion",
                !isGridView && "max-h-10",
              )}
            >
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
    </div>
  );
};

export const Events = ({
  events,
  featured,
  filtersChanges,
  page,
  onPageChange,
  filters,
}: {
  events: ListEvent[] | undefined;
  featured: ListEvent[] | undefined;
  filtersChanges: (filters: Filters | null) => void;
  page: number;
  onPageChange: (page: number) => void;
  filters: Filters | null;
}) => {
  const [isGridView, setIsGridView] = useState<boolean>(true);
  const eventsToRender = (events ?? []).slice(0, 15);
  console.log("events featured", events);

  const FeaturedEvents = () => {
    return (
      <div className="bg-[#FDEE7A] px-4 pt-6 overflow-hidden">
        <h1 className="text-[30px] lg:text-3xl text-[#7B3E29] font-bold pb-2 uppercase">
          Featured Events
        </h1>

        <div
          className={clsx(
            !isGridView
              ? "grid grid-rows-3 gap-8 pb-16"
              : "grid grid-cols-1 md:grid-cols-3 gap-8 pb-8",
          )}
        >
          {featured
            ?.filter((event: ListEvent) => event.featured === true)
            .slice(0, 3)
            .map((event: ListEvent) => (
              <div key={event.id} className="-mb-[90px]">
                <EventCard event={event} isGridView={isGridView} />
              </div>
            ))}
        </div>
      </div>
    );
  };
  return (
    <>
      <ExploreEvents onChange={filtersChanges} filters={filters} />
      <FeaturedEvents />
      <EventFilters
        isGridView={isGridView}
        viewModeChanged={setIsGridView}
        onChange={filtersChanges}
        filters={filters}
      />
      <div
        className={clsx(
          "grid gap-x-6",
          isGridView ? "grid-cols-1 md:grid-cols-3" : "",
        )}
      >
        {eventsToRender?.map((event, i) => (
          <EventCard key={event.id} event={event} isGridView={isGridView} />
        ))}
      </div>
      <div className="mt-8 flex justify-between">
        <div>
          {page !== 1 && (
            <button
              className="px-8 py-2 duration-300"
              onClick={() => onPageChange((page -= 1))}
            >
              <ChevronLeft className="w-10 h-10 mr-2" />
            </button>
          )}
        </div>
        {events?.length === 16 && (
          <button
            className="px-8 py-2 duration-300"
            onClick={() => onPageChange((page += 1))}
          >
            <ChevronRight className="w-10 h-10 mr-2" />
          </button>
        )}
      </div>
    </>
  );
};
