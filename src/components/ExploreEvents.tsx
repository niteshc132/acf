import { ListBox as List } from "./ListBox";
import { useEffect, useState } from "react";
import {
  EventAccessibility,
  EventFormat,
  EventCatchment,
  EventType,
  EventTopicArea,
} from "../server/supabase/tables/event";

import { moons } from "../helpers/moons";

export class Filters {
  keyword?: string | null;
  startDate?: Date | null;
  endDate?: Date | null;
  accessibility?: EventAccessibility[];
  eventType?: EventType[];
  eventCatchment?: EventCatchment[];
  eventFormat?: EventFormat[];
  eventTopicArea?: EventTopicArea[];
}

const eventTopic = Object.keys(EventTopicArea).map((v: any) => ({
  id: EventTopicArea[v as never],
  name: v.replaceAll("_", " "),
}));
const eventCatchment = Object.keys(EventCatchment).map((v: any) => ({
  id: EventCatchment[v as never],
  name: v.replaceAll("_", " "),
}));

export const ExploreEvents = ({
  onChange,
  filters,
}: {
  onChange: (filters: Filters | null) => void;
  filters: Filters | null;
}) => {
  const [state, setState] = useState<Filters | null>(filters ?? null);
  const [isHovered, setIsHovered] = useState(-1);

  useEffect(() => {
    setState(filters);
  }, [filters]);

  return (
    <div className="my-10 p-6 bg-[#68A5D9] space-y-5">
      <div>
        <div className="uppercase font-bold flex flex-col text-[37px] text-white">
          EXPLORE 2023 PROGRAMME
        </div>
        <form
          className="flex flex-col"
          onSubmit={(e) => {
            e.preventDefault();
            onChange(state);
          }}
        >
          <div>
            <input
              type="Search"
              name="Search"
              id="Search"
              className="h-14 font-fraktion font-bold p-2 pl-6 lg:mr-2 mt-4 w-full text-xl text-[#757C89] border-none focus:ring-0 focus:ring-offset-0"
              placeholder="Search"
              onChange={(e) => setState({ ...state, keyword: e.target.value })}
            />
          </div>
          {/* <button
            type="submit"
            className=" hidden ml-1 p-2 mt-4 rounded-3xl min-w-[100px]"
          >
            Submit
          </button> */}
        </form>
      </div>
      <div className="mt-2 flex py-3 justify-around">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start ">
          <div className="relative col-span-1 bg-white hover:bg-gray-100">
            <div
              className="w-full px-4 py-2 flex justify-center items-center text-[#68A5D9] font-bold text-[24px] cursor-pointer"
              onClick={() =>
                document
                  ?.getElementById("programme")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              FULL PROGRAMME
            </div>
          </div>

          <div className="relative col-span-1 bg-white text-[#68A5D9] font-bold text-[24px] hover:bg-gray-100">
            <List
              value={state?.eventTopicArea}
              onChange={(value: string | string[]) => {
                const newState = {
                  ...state,
                  eventTopicArea: value as EventTopicArea[],
                };
                setState(newState);
                onChange(newState);
              }}
              options={eventTopic}
              label="BY TOPIC AREA"
              multiple={true}
              dropIcon={false}
              textCenter={true}
              border={false}
            />
          </div>

          <div className="relative col-span-1 bg-white text-[#68A5D9] font-bold text-[24px] hover:bg-gray-100">
            <List
              value={state?.eventCatchment}
              onChange={(value: string | string[]) => {
                const newState = {
                  ...state,
                  eventCatchment: value as EventCatchment[],
                };
                setState(newState);
                onChange(newState);
              }}
              options={eventCatchment}
              label="BY LOCATION"
              subtitle="Catchments"
              multiple={true}
              dropIcon={false}
              border={false}
              textCenter={true}
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col m-auto p-auto ">
        <div className="flex overflow-x-scroll ">
          {Array.from(Array(30)).map((_, i) => (
            <div key={i} className="inline-block pr-3 pb-4  ">
              <div
                onMouseOver={() => setIsHovered(i)}
                onMouseLeave={() => setIsHovered(-1)}
                onClick={() => {
                  setState(null);
                  const newState = {
                    ...state,
                    startDate: new Date(moons?.[i]?.date as string),
                    endDate: new Date(moons?.[i]?.date as string),
                  };
                  setState(newState);
                  onChange(newState);
                }}
                className="bg-white w-14 h-20 max-w-xs overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out text-center flex items-center justify-center opacity-90"
              >
                {isHovered == i ? (
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 26 26"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d={moons[i]?.p1} fill="#757C89" />
                    <path d={moons[i]?.p2} fill="#757C89" />
                    <path d={moons[i]?.p3} fill="#757C89" />
                  </svg>
                ) : (
                  <div className="text-[#757C89] grid grid-rows-2 font-fraktion font-bold -mb-2">
                    <p className="text-[24px] -mb-1">{i == 0 ? "31" : i}</p>{" "}
                    <p className="text-[18px] -mt-1 font-semibold">
                      {i == 0 ? "AUG" : "SEP"}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
