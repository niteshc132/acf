import { useRef } from "react";
import { CSVLink } from "react-csv";
import { Event } from "../server/supabase/tables/event";

export const CSVExportButton = ({
  events,
}: {
  events: Event[] | undefined;
}) => {
  const headers = [
    { label: "Id", key: "id" },
    { label: "Title", key: "title" },
    { label: "Location", key: "location" },
    { label: "Start Date", key: "startDate" },
    { label: "End Date", key: "endDate" },
    { label: "Time", key: "time" },
    { label: "Accessibility", key: "accessibility" },
    { label: "Register", key: "register" },
    { label: "Description", key: "description" },
    { label: "Slug", key: "slug" },
    { label: "Image Url", key: "image_url" },
    { label: "Wheelchair Friendly Event", key: "wheelchair_friendly_event" },
    { label: "Visual Event", key: "visual_event" },
    { label: "Audio Described Event", key: "audio_described_event" },
    {
      label: "Sign Language Interpretation",
      key: "sign_language_interpretation",
    },
    { label: "Braille Resources", key: "braille_resources" },
    { label: "Conference Or Symposium", key: "conference_or_symposium" },
    { label: "Panel Discussion", key: "panel_discussion" },
    { label: "Webinar Or Forum", key: "webinar_or_forum" },
    { label: "Podcast", key: "podcast" },
    { label: "Innovation Showcase", key: "innovation_showcase" },
    {
      label: "Hospitality Or Dining Experience",
      key: "hospitality_or_dining_experience",
    },
    {
      label: "Installation Exhibition Performance Film Screening Or Concert",
      key: "installation_exhibition_performance_film_screening_or_concert",
    },
    {
      label: "City Street Public Space And Mobile Activation",
      key: "city_street_public_space_and_mobile_activation",
    },
    {
      label: "Sustainable Transport Initiative",
      key: "sustainable_transport_initiative",
    },
    {
      label: "Circular Economy Or Waste Reduction Initiative",
      key: "circular_economy_or_waste_reduction_initiative",
    },
    {
      label: "Award Competition Challenge Or Hackathon",
      key: "award_competition_challenge_or_hackathon",
    },
    {
      label: "Open Day Or Educational Tour",
      key: "open_day_or_educational_tour",
    },
    { label: "Marae Gathering", key: "marae_gathering" },
    {
      label: "Community Initiative Or Volunteering Day",
      key: "community_initiative_or_volunteering_day",
    },
    { label: "Citizen Engagement", key: "citizen_engagement" },
    {
      label: "Health Wellness Or Fitness Related",
      key: "health_wellness_or_fitness_related",
    },
    { label: "Other", key: "other" },
    { label: "In Person", key: "in_person" },
    { label: "Hybrid", key: "hybrid" },
    { label: "Virtual", key: "virtual" },
    { label: "Private", key: "private" },
  ];

  // const [exportData, setData] = useState<any[]>([]);
  const csvInstance: any = useRef();

  // const getEventsToExport = async () => {
  //   const data = await getEvents();
  //   setData(data);
  // };

  // useEffect(() => {
  //   if (events.length > 0) {
  //     csvInstance.current.link.click();
  //     setData([]);
  //   }
  // }, [events]);

  // const htmlRegexG = "/</?[ws]*>|<.+[W]>/g";

  const exportData = events?.map((event) => ({
    id: event.id,
    title: event.title,
    location: event.location
      .replace(/(<([^>]+)>)/gi, "")
      .replace(/[^a-zA-Z0-9 ]/g, ""),
    startDate: event.startDate,
    endDate: event.endDate,
    accessibility: event.accessibility,
    time: event.time,
    register: event.register,
    description: event.description
      .replace(/(<([^>]+)>)/gi, "")
      .replace(/[^a-zA-Z0-9 ]/g, ""),
    slug: event.slug,
    image_url: event.image_url,
    wheelchair_friendly_event: event.wheelchair_friendly_event,
    visual_event: event.visual_event,
    audio_described_event: event.audio_described_event,
    sign_language_interpretation: event.sign_language_interpretation,
    braille_resources: event.braille_resources,
    conference: event.conference,
    panel_discussion: event.panel_discussion,
    webinar_or_forum: event.webinar_or_forum,
    podcast: event.podcast,
    innovation_showcase: event.innovation_showcase,
    hospitality_or_dining_experience: event.hospitality_or_dining_experience,
    performance: event.performance,
    city_street_public_space_and_mobile_activation:
      event.city_street_public_space_and_mobile_activation,
    sustainable_transport_initiative: event.sustainable_transport_initiative,
    circular_economy_or_waste_reduction_initiative:
      event.circular_economy_or_waste_reduction_initiative,
    competition: event.competition,
    open_day_or_educational_tour: event.open_day_or_educational_tour,
    marae_gathering: event.marae_gathering,
    community_initiative_or_volunteering_day:
      event.community_initiative_or_volunteering_day,
    citizen_engagement: event.citizen_engagement,
    health_wellness_or_fitness_related:
      event.health_wellness_or_fitness_related,
    other: event.other,
    in_person: event.in_person,
    hybrid: event.hybrid,
    virtual: event.virtual,
    private: event.private,
    more_information: event.more_information,
    email: event.email,
  }));

  return (
    <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
      {exportData && exportData.length > 0 && (
        <CSVLink
          headers={headers}
          data={exportData}
          filename="acf-events"
          ref={csvInstance}
        >
          <a className="inline-flex items-center justify-center rounded-md border border-transparent bg-yellow-500 px-4 py-2 text-sm font-medium shadow-sm hover:bg-brown-500 hover:text-white sm:w-auto">
            Download events
          </a>
        </CSVLink>
      )}
    </div>
  );
};
