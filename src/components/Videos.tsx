import Image from "next/image";
import Link from "next/link";
import { ListEvent, ListEventOrg } from "../server/supabase/tables/event";
import { ChevronRight } from "./ChevronRight";
import { ChevronLeft } from "./ChevronLeft";

export const Videos = ({
  events,
  page,
  onPageChange,
}: {
  events: ListEvent[] | undefined;
  page: number;
  onPageChange: (page: number) => void;
}) => {
  const renderEvent = (event: ListEvent, i: number) => {
    let organisations: ListEventOrg[] = [];
    if (event && event.organisations) {
      const event_orgs = event.organisations.sort(
        (a, b) => Date.parse(a.created_at) - Date.parse(b.created_at),
      );
      organisations = event_orgs;
    }

    if (i === 15) return <div />;

    return (
      <Link href={`/media/${event.slug}`}>
        <div className="relative aspect-square min-w-[240px] mr-2">
          {event.image_url && event.image_url !== "" && (
            <Image src={event.image_url} alt="" className="object-cover" fill />
          )}
        </div>
        <div>
          <div className="pt-6 font-light text-3xl tracking-tighter uppercase">
            {event.title}
          </div>
          <div className="pt-4 font-medium uppercase leading-tight text-gray-400">
            {organisations.map((org) => org.title).join(" | ")}
          </div>
        </div>
      </Link>
    );
  };

  return (
    <>
      <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">
        {events?.map((event, i) => (
          <div key={event.id}>{renderEvent(event, i)}</div>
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
