import { useMutation, useQuery } from "react-query";
import { supabase } from "../client";
import { Filters } from "../../../components/EventFilters";

type NextQueryParam = string | string[] | undefined;

export enum EventType {
  "in_person" = "in_person",
  "hybrid" = "hybrid",
  "virtual" = "virtual",
  "free" = "free",
  "featured" = "featured",
}

type EventTypeType = Record<EventType, boolean>;
type PartialEventTypeType = Partial<EventTypeType>;
export enum EventCatchment {
  "Te Waitemataa / Waitemataa Harbour " = "Te Waitemataa / Waitemataa Harbour ",
  "Te Manukaa / Manukau Harbour" = "Te Manukaa / Manukau Harbour",
  "Te Tai-o-Reehua / Tasman Sea" = "Te Tai-o-Reehua / Tasman Sea",
  "Kaipara Moana / Kaipara Harbour" = "Kaipara Moana / Kaipara Harbour",
  "Te Moana-nui-a-Toi / Hauraki Gulf" = "Te Moana-nui-a-Toi / Hauraki Gulf",
}
type EventCatchmentType = Record<EventCatchment, boolean>;
type PartialEventCatchmentType = Partial<EventCatchmentType>;
export enum EventTopicArea {
  "natural_enviroment" = "natural_enviroment",
  "built_enviroment" = "built_enviroment",
  "communities_coast" = "communities_coast",
  "transport" = "transport",
  "energy_industry" = "energy_industry",
  "economy" = "economy",
  "Food" = "Food",
  "te_puawaitanga_oo_te_taatai" = "te_puawaitanga_oo_te_taatai",
  "whaanau,_rangatahi_&_tamariki" = "whaanau",
  "arts_&_culture" = "arts_cutlure",
}
type EventTopicAreaType = Record<EventTopicArea, boolean>;
type PartialEventTopicAreaType = Partial<EventTopicAreaType>;
export enum EventFormat {
  "panel_discussion" = "panel_discussion",
  "webinar_or_forum" = "webinar_or_forum",
  "podcast" = "podcast",
  "conference" = "conference",
  "workshop" = "workshop",
  "meetup" = "meetup",
  "educational" = "educational",
  "outdoor_activity" = "outdoor_activity",
  "exhibition" = "exhibition",
  "film_screening" = "film_screening",
  "innovation_showcase" = "innovation_showcase",
  "award_ceremony" = "award_ceremony",
  "hospitality_or_dining_experience" = "hospitality_or_dining_experience",
  "performance" = "performance",
  "city_street_public_space_and_mobile_activation" = "city_street_public_space_and_mobile_activation",
  "sustainable_transport_initiative" = "sustainable_transport_initiative",
  "circular_economy_or_waste_reduction_initiative" = "circular_economy_or_waste_reduction_initiative",
  "competition" = "competition",
  "open_day_or_educational_tour" = "open_day_or_educational_tour",
  "marae_gathering" = "marae_gathering",
  "community_initiative_or_volunteering_day" = "community_initiative_or_volunteering_day",
  "citizen_engagement" = "citizen_engagement",
  "health_wellness_or_fitness_related" = "health_wellness_or_fitness_related",
  "other" = "other",
}

type EventFormatType = Record<EventFormat, boolean>;
type PartialEventFormatType = Partial<EventFormatType>;

export enum EventSwitch {
  "private" = "private",
}

type EventSwitchType = Record<EventSwitch, boolean>;
type PartialEventSwitchType = Partial<EventSwitchType>;

export enum EventAccessibility {
  "Wheel Chair Friendly" = "wheelchair_friendly_event",
  "Visual Event" = "visual_event",
  "Audio Described Event" = "audio_described_event",
  "Sign Language" = "sign_language_interpretation",
  "Braille" = "braille_resources",
}

type EventAccessibilityType = Record<EventAccessibility, boolean>;
type PartialEventAccessibilityType = Partial<EventAccessibilityType>;

export interface BaseEvent {
  id: number;
  title: string;
  slug: string;
  image_url: string;
  free: boolean;
  featured: boolean;
}

export interface ListEvent extends BaseEvent {
  organisations?: ListEventOrg[];
  startdate: string;
  description: string;
  enddate: string;
}

export interface ListEventOrg {
  created_at: string;
  event_id: number;
  id: number;
  image_url?: string;
  title: string;
}

export interface Event
  extends BaseEvent,
    EventSwitchType,
    EventTypeType,
    EventFormatType,
    EventAccessibilityType,
    EventTopicAreaType,
    EventCatchmentType {
  startDate: string;
  endDate: string;
  accessibility: string;
  time: string;
  location: string;
  description: string;
  more_information: string;
  catchment?: string;
  topicArea?: string;
  register: string;
  email: string;
  lng: number;
  lat: number;
  videoUrl: string;
  videoDescription: string;
  files: string[];
  event_organisations?: {
    created_at: string;
    event_id: number;
    organisation_id: number;
    organisations: {
      created_at: string;
      id: number;
      image_url: string;
      title: string;
    };
  }[];
}

export interface UpsertEventProps
  extends PartialEventSwitchType,
    PartialEventTypeType,
    PartialEventFormatType,
    PartialEventAccessibilityType,
    PartialEventTopicAreaType,
    PartialEventCatchmentType {
  id?: number;
  title?: string;
  slug?: string;
  startDate?: string;
  endDate?: string;
  time?: string;
  location?: string;
  description?: string;
  more_information?: string;
  catchment?: string;
  topic_area?: string;
  free?: boolean;
  featured?: boolean;
  register?: string;
  image_url?: string;
  email?: string;
  lng?: number;
  lat?: number;
  videoUrl?: string;
  videoDescription?: string;
  files?: string[];
}

interface DeleteEventProps {
  id: number;
}

export const getEventBySlug = async (eventSlug: NextQueryParam) => {
  const { data, error } = await supabase
    .from<Event>("events")
    .select(
      `
      *,
      event_organisations (
        *,
        organisations:organisation_id (
          *
        )
      )
    `,
    )
    .eq("slug", eventSlug as string)
    .single();

  if (error) throw error;
  return data;
};

export const useGetEventBySlug = (eventSlug: NextQueryParam) => {
  return useQuery(`event-slug-${eventSlug}`, () => getEventBySlug(eventSlug), {
    enabled: !!eventSlug,
  });
};

const getEvent = async (eventId: NextQueryParam) => {
  const { data, error } = await supabase
    .from<Event>("events")
    .select(
      `
      *,
      event_organisations (
        *,
        organisations:organisation_id (
          *
        )
      )
    `,
    )
    .eq("id", +eventId!)
    .single();

  if (error) throw error;
  return data;
};

export const useGetEvent = (eventId: NextQueryParam) => {
  return useQuery(`event-${eventId}`, () => getEvent(eventId), {
    enabled: !!eventId,
  });
};

const getEvents = async () => {
  const query = supabase.from<Event>("events").select(
    `
    *,
    event_organisations (
      *,
      organisations:organisation_id (
        *
      )
    )
  `,
  );

  // TODO: fix this in the stored procedure
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore - Supabase types are wrong
  const { error, data } = await query.order("startdate");
  if (error) throw error;
  return data;
};

export const useGetEvents = () => {
  return useQuery("event-list", () => getEvents());
};

const getRelatedEvents = async (year: number) => {
  const { data, error } = await supabase.rpc("get_nearby_events3", {
    event_date: `${year}-01-01`,
  });
  if (error) throw error;
  // startDate & endDate are coming back as startdate & enddate.
  // TODO: fix this in the stored procedure
  data.map((event: any) => {
    event.startDate = event.startdate;
    event.endDate = event.enddate;
  });
  return data;
};

export const useGetRelatedEvents = (year: number) => {
  return useQuery(`related-events`, () => getRelatedEvents(year));
};

const getRelatedMedia = async () => {
  const { data, error } = await supabase.rpc("get_nearby_media_1");
  if (error) throw error;
  return data;
};

export const useGetRelatedMedia = () => {
  return useQuery(`related-media`, () => getRelatedMedia());
};

// get_media_by_filter

const getMediaByFilter = async (pagination: {
  offset: number;
  limit: number;
}) => {
  const offset = pagination.offset;
  const limit = pagination.limit;
  const query = supabase.rpc<ListEvent[]>("get_media_by_filter_1", {
    limit_count: limit,
    offset_count: offset,
  });
  const { error, data } = await query;
  let newData: any;
  if (data) {
    newData = data?.map((event: any) => ({
      ...event,
      organisations: JSON.parse(event.organisations),
    }));
  }
  if (error) throw error;
  return newData;
};

const pageCount = 16;

export const useGetMediaByFilters = (page: number) => {
  return useQuery("get-media-list-filter", () =>
    getMediaByFilter({
      offset: (pageCount - 1) * (page - 1),
      limit: pageCount,
    }),
  );
};

const getEventsByFilters = async (
  filters: any | null,
  pagination: { offset: number; limit: number },
  year: 2022 | 2023,
) => {
  const offset = pagination.offset;
  const limit = pagination.limit;
  const query = supabase.rpc<ListEvent[]>("get_events_by_filter_8", {
    keyword: filters?.keyword,
    topicarea_param: filters?.eventTopicArea
      ? filters.eventTopicArea.join(",")
      : null,
    catchment_param: filters?.eventCatchment
      ? filters.eventCatchment.join(",")
      : null,

    // format startDate as YYYY-MM-DD
    start_date: filters?.startDate
      ? new Date(filters.startDate).toISOString().split("T")[0]
      : year
      ? `${year}/01/01`
      : "",
    end_date: filters?.endDate
      ? new Date(filters.endDate).toISOString().split("T")[0]
      : null,
    limit_count: limit,
    offset_count: offset,
    wheelchair: filters?.accessibility?.includes("wheelchair_friendly_event")
      ? true
      : null,
    visual: filters?.accessibility?.includes("visual_event") ? true : null,
    audio: filters?.accessibility?.includes("audio_described_event")
      ? true
      : null,
    sign_language: filters?.accessibility?.includes(
      "sign_language_interpretation",
    )
      ? true
      : null,
    braille: filters?.accessibility?.includes("braille_resources")
      ? true
      : null,
    // Event type
    person: filters?.eventType?.includes("in_person") ? true : null,
    hybr: filters?.eventType?.includes("hybrid") ? true : null,
    virt: filters?.eventType?.includes("virtual") ? true : null,
    free_param: filters?.eventType?.includes("free") ? true : null,
    featured_param: filters?.eventType?.includes("featured") ? true : null,
    // Event format
    conference_param: filters?.eventFormat?.includes("conference")
      ? true
      : null,
    panel: filters?.eventFormat?.includes("panel_discussion") ? true : null,
    webinar: filters?.eventFormat?.includes("webinar_or_forum") ? true : null,
    pod: filters?.eventFormat?.includes("podcast") ? true : null,
    innovation: filters?.eventFormat?.includes("innovation_showcase")
      ? true
      : null,
    hospitality: filters?.eventFormat?.includes(
      "hospitality_or_dining_experience",
    )
      ? true
      : null,
    installation: filters?.eventFormat?.includes(
      "installation_exhibition_performance_film_screening_or_concert",
    )
      ? true
      : null,
    city: filters?.eventFormat?.includes(
      "city_street_public_space_and_mobile_activation",
    )
      ? true
      : null,
    sustainable: filters?.eventFormat?.includes(
      "sustainable_transport_initiative",
    )
      ? true
      : null,
    circular: filters?.eventFormat?.includes(
      "circular_economy_or_waste_reduction_initiative",
    )
      ? true
      : null,
    award: filters?.eventFormat?.includes(
      "award_competition_challenge_or_hackathon",
    )
      ? true
      : null,
    open: filters?.eventFormat?.includes("open_day_or_educational_tour")
      ? true
      : null,
    marae: filters?.eventFormat?.includes("marae_gathering") ? true : null,
    community: filters?.eventFormat?.includes(
      "community_initiative_or_volunteering_day",
    )
      ? true
      : null,
    citizen: filters?.eventFormat?.includes("citizen_engagement") ? true : null,
    health: filters?.eventFormat?.includes("health_wellness_or_fitness_related")
      ? true
      : null,
    oth: filters?.eventFormat?.includes("other") ? true : null,
  });

  const { error, data } = await query;
  let newData: any;
  if (data) {
    newData = data?.map((event: any) => ({
      ...event,
      organisations: event.organisations,
    }));
  }
  if (error) throw error;
  return newData;
};

export const useGetEventsByFilters = (
  filters: Filters | null,
  page: number,
  year: 2022 | 2023,
) => {
  return useQuery("get-event-list-filter", () =>
    getEventsByFilters(
      filters,
      {
        offset: (pageCount - 1) * (page - 1),
        limit: pageCount,
      },
      year,
    ),
  );
};
const getFeaturedEvents = async (year: 2022 | 2023) => {
  const query = supabase.rpc<ListEvent[]>("get_events_by_filter_7", {
    featured: true,
  });
  const { error, data } = await query;
  let newData: any;
  if (data) {
    newData = data?.map((event: any) => ({
      ...event,
      organisations: event.organisations,
    }));
  }
  if (error) throw error;
  return newData;
};
export const useGetFeaturedEvents = (year: 2022 | 2023) => {
  return useQuery("get-event-list-filter", () => getFeaturedEvents(year));
};

const getAdminEvents = async () => {
  const { error, data } = await supabase
    .from<Event>("events")
    .select(
      `
      *,
      event_organisations (
        *,
        organisations:organisation_id (
          *
        )
      )
    `,
    )
    .order("id");
  if (error) throw error;
  return data;
};

export const useGetAdminEvents = () => {
  return useQuery("admin-event-list", () => getAdminEvents());
};

const getAdminVideoEvents = async () => {
  const query = supabase.rpc<ListEvent[]>("get_media");

  const { error, data } = await query;
  let newData: any;
  if (data) {
    newData = data?.map((event: any) => ({
      ...event,
      organisations: JSON.parse(event.organisations),
    }));
  }
  if (error) throw error;
  return newData;
};

export const useGetAdminVideoEvents = () => {
  return useQuery("admin-video-event-list", () => getAdminVideoEvents());
};

const updateEvent = async (props: UpsertEventProps) => {
  const { error } = await supabase
    .from("events")
    .update([{ ...props, id: undefined }])
    .eq("id", props.id);
  if (error) throw error;
};

export const useUpdateEvent = () => {
  return useMutation((props: UpsertEventProps) => updateEvent(props));
};

const createEvent = async (props: UpsertEventProps) => {
  const newProps = props;
  newProps.id = undefined;
  const { error, data } = await supabase
    .from<Event>("events")
    .insert(newProps as any);
  if (error) throw error;
  return data;
};

export const useCreateEvent = () => {
  return useMutation((props: UpsertEventProps) => createEvent(props));
};

const deleteEvent = async ({ id }: DeleteEventProps) => {
  const result = await supabase.from("events").delete().match({ id });
  if (result.error) throw result.error;
  return result.data;
};

export const useDeleteEvent = () => {
  return useMutation((props: DeleteEventProps) => deleteEvent(props));
};
