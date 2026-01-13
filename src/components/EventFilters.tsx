import { ListBox as List } from "./ListBox";
import { useEffect, useRef, useState } from "react";
import {
  EventAccessibility,
  EventCatchment,
  EventFormat,
  EventTopicArea,
  EventType,
} from "../server/supabase/tables/event";
import {
  faAudioDescription,
  faBraille,
  faEyeLowVision,
  faGrip,
  faGripLines,
  faSignLanguage,
  faTimes,
  faChevronDown,
  faWheelchair,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import clsx from "clsx";
import { formatDate } from "../helpers/formatDate";

export class Filters {
  keyword?: string | null;
  startDate?: Date | null;
  endDate?: Date | null;
  accessibility?: EventAccessibility[];
  eventType?: EventType[];
  eventCatchment?: EventCatchment[];
  eventTopicArea?: EventTopicArea[];
  eventFormat?: EventFormat[];
}

const icons = {
  [EventAccessibility.Braille]: faBraille,
  [EventAccessibility["Audio Described Event"]]: faAudioDescription,
  [EventAccessibility["Visual Event"]]: faEyeLowVision,
  [EventAccessibility["Sign Language"]]: faSignLanguage,
  [EventAccessibility["Wheel Chair Friendly"]]: faWheelchair,
};
const accessibilityTypes = Object.keys(EventAccessibility).map((v: any) => ({
  id: EventAccessibility[v as never],
  name: v,
  icon: icons[EventAccessibility[v as never]],
}));
const eventFormats = Object.keys(EventFormat).map((v: any) => ({
  id: EventFormat[v as never],
  name: v.replaceAll("_", " "),
}));
const eventTypes = Object.keys(EventType).map((v: any) => ({
  id: EventType[v as never],
  name: v.replaceAll("_", " "),
}));
const eventTopicArea = Object.keys(EventTopicArea).map((v: any) => ({
  id: EventTopicArea[v as never],
  name: v.replaceAll("_", " "),
}));
export const EventFilters = ({
  isGridView,
  onChange,
  viewModeChanged,
  filters,
}: {
  isGridView: boolean;
  onChange: (filters: Filters | null) => void;
  viewModeChanged: (mode: boolean) => void;
  filters: Filters | null;
}) => {
  const [state, setState] = useState<Filters | null>(filters ?? null);
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const divRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setState(filters);
  }, [filters]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (divRef.current && !divRef.current.contains(event.target as Node)) {
        setIsDatePickerVisible(false);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  let displayDate = "Select Date";
  if (state?.startDate && !state?.endDate) {
    const startDate = new Date(state?.startDate);
    const formattedDate = startDate
      .toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
      })
      .replace(/\//g, ".");
    displayDate = `${formattedDate} — 29.09.23`;
  }
  if (!state?.startDate && state?.endDate) {
    const endDate = new Date(state?.endDate);
    const formattedDate = endDate
      .toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
      })
      .replace(/\//g, ".");
    displayDate = `31.08.23 — ${formattedDate}`;
  }
  if (state?.startDate && state?.endDate) {
    const startDate = new Date(state.startDate).toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
    });
    const endDate = new Date(state.endDate).toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
    });
    displayDate = `${startDate} — ${endDate}`;
  }

  return (
    <div className="py-6">
      <div className="py-6">
        <div
          className="uppercase font-bold flex flex-col text-[37px]"
          id="programme"
        >
          2023 PROGRAMME
          {/* GRID/LIST View disabled for now */}
          {/* <div className="hidden lg:flex absolute self-end h-8 text-sm mt-3">
            <button
              className={clsx(
                "flex justify-center items-center border border-black ml-2 px-2",
                isGridView && "bg-black text-white",
              )}
              onClick={() => viewModeChanged(true)}
            >
              <FontAwesomeIcon
                icon={faGrip}
                className="h-5 w-5 mr-2 "
                aria-hidden="true"
              />
              <div>Grid view</div>
            </button>
            <button
              className={clsx(
                "flex justify-center items-center border border-black ml-2 px-2",
                !isGridView && "bg-black text-white",
              )}
              onClick={() => viewModeChanged(false)}
            >
              <FontAwesomeIcon
                icon={faGripLines}
                className="h-5 w-5 mr-2 "
                aria-hidden="true"
              />
              <div>List view</div>
            </button>
          </div> */}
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
              className="border-2 h-14 border-black font-fraktion font-bold p-2 pl-6 lg:mr-2 mt-4 w-full text-xl text-[#757C89]  focus:border-black focus:ring-0  "
              placeholder="Search"
              onChange={(e) => setState({ ...state, keyword: e.target.value })}
            />
          </div>
          <button
            type="submit"
            className="hidden ml-1 border border-blue-200 p-2 mt-4 rounded-3xl min-w-[100px]"
          >
            Submit
          </button>
        </form>
      </div>
      <div className="mt-2 flex py-3 justify-between">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
          <div className="relative col-span-1" ref={divRef}>
            <button
              className={clsx(
                "border-2 border-black px-4 w-full py-2 font-bold text-left",
                (state?.startDate || state?.endDate) && "border-blue-400",
              )}
              onClick={() => setIsDatePickerVisible(!isDatePickerVisible)}
            >
              <FontAwesomeIcon
                icon={faChevronDown}
                className=" absolute right-0 h-5 w-5 mr-4  "
                aria-hidden="true"
              />
              {displayDate}
            </button>
            {isDatePickerVisible && (
              <form
                className="absolute z-30 p-5 top-12 bg-white shadow-2xl border left-0 w-full flex flex-col"
                onSubmit={(e) => {
                  e.preventDefault();
                  onChange(state);
                  setIsDatePickerVisible(false);
                }}
              >
                <label htmlFor="startDate">From:</label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  min="2023-08-31"
                  max="2023-09-29"
                  className="border p-2 !outline-0"
                  onChange={(e) => {
                    const newDate = e.target.value;
                    if (newDate) {
                      setState({
                        ...state,
                        startDate: new Date(e.target.value),
                      });
                    }
                  }}
                  value={formatDate(state?.startDate ?? new Date("2023-08-31"))}
                />

                <label className="mt-2" htmlFor="endDate">
                  To:
                </label>
                <input
                  type="date"
                  className="border p-2 !outline-0"
                  id="endDate"
                  name="endDate"
                  min="2023-08-31"
                  max="2023-09-29"
                  value={formatDate(state?.endDate ?? new Date("2023-09-29"))}
                  onChange={(e) => {
                    const newDate = e.target.value;
                    if (newDate) {
                      setState({
                        ...state,
                        endDate: new Date(e.target.value),
                      });
                    }
                  }}
                />

                <button
                  type="submit"
                  className="ml-1 mt-6 border border-blue-200 p-2 rounded-3xl min-w-[100px"
                >
                  Submit
                </button>
              </form>
            )}
          </div>
          <div className="relative col-span-1">
            <List
              dropIcon={true}
              value={state?.eventTopicArea}
              onChange={(value: string | string[]) => {
                const newState = {
                  ...state,
                  eventTopicArea: value as EventTopicArea[],
                };
                setState(newState);
                onChange(newState);
              }}
              options={eventTopicArea}
              label="Topic Area"
              multiple={true}
              textCenter={false}
              border={true}
              suppressCloseOnSelect={true}
            />
          </div>
          <div className="relative col-span-1">
            <List
              dropIcon={true}
              value={state?.eventType}
              onChange={(value: string | string[]) => {
                const newState = { ...state, eventType: value as EventType[] };
                setState(newState);
                onChange(newState);
              }}
              options={eventTypes}
              label="Event Type"
              multiple={true}
              border={true}
              suppressCloseOnSelect={true}
              textCenter={false}
            />
          </div>
          <div className="relative col-span-1 flex items-center">
            <div className="flex-grow">
              <List
                value={state?.accessibility}
                onChange={(value: string | string[]) => {
                  const newState = {
                    ...state,
                    accessibility: value as EventAccessibility[],
                  };
                  setState(newState);
                  onChange(newState);
                }}
                options={accessibilityTypes}
                label="Accessibility"
                multiple={true}
                dropIcon={true}
                border={true}
                suppressCloseOnSelect={true}
                textCenter={false}
              />
            </div>
            {state && !!Object.keys(state).length && (
              <button
                className="w-[42px] flex justify-center items-center border border-black h-[42px] ml-2"
                onClick={() => {
                  setState(null);
                  onChange(null);
                  setIsDatePickerVisible(false);
                }}
              >
                <FontAwesomeIcon
                  icon={faTimes}
                  className="h-5 w-5"
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
