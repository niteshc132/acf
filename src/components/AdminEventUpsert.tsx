import Link from "next/link";
import { useRouter } from "next/router";
import { FormEvent, useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  Event,
  EventAccessibility,
  EventFormat,
  EventSwitch,
  EventType,
  UpsertEventProps,
  useCreateEvent,
  useUpdateEvent,
} from "../server/supabase/tables/event";
import { v4 as uuidv4 } from "uuid";
import { supabase } from "../server/supabase/client";
import Image from "next/image";
import { AdminHtmlInput } from "./AdminHtmlInput";
import { useQueryClient } from "react-query";
import { Switch } from "@headlessui/react";
import { clsx } from "clsx";
import { EventDescription } from "./EventDescription";

export const AdminEventUpsert = ({
  action,
  event,
}: {
  action: "create" | "update";
  event?: Event | null | undefined;
}) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [state, setState] = useState<UpsertEventProps>({
    id: 0,
    title: "",
    slug: "",
    startDate: "",
    endDate: "",
    time: "",
    location: "",
    description: "",
    more_information: "",
    catchment: "",
    topic_area: "",
    register: "",
    image_url: "",
    email: "",
    lng: 0,
    lat: 0,
    free: false,
    featured: false,
    in_person: false,
    hybrid: false,
    virtual: false,
    braille_resources: false,
    sign_language_interpretation: false,
    audio_described_event: false,
    visual_event: false,
    wheelchair_friendly_event: false,
    conference: false,
    panel_discussion: false,
    webinar_or_forum: false,
    podcast: false,
    innovation_showcase: false,
    hospitality_or_dining_experience: false,
    performance: false,
    city_street_public_space_and_mobile_activation: false,
    sustainable_transport_initiative: false,
    circular_economy_or_waste_reduction_initiative: false,
    competition: false,
    open_day_or_educational_tour: false,
    marae_gathering: false,
    community_initiative_or_volunteering_day: false,
    citizen_engagement: false,
    health_wellness_or_fitness_related: false,
    other: false,
    files: [],
  });

  useEffect(() => {
    if (!event) return;
    const newEvent = { ...event };
    newEvent.event_organisations = undefined;
    setState({ ...newEvent });
  }, [event]);

  const createEventMutation = useCreateEvent();
  const updateEventMutation = useUpdateEvent();

  const handleAction = async () => {
    if (!state.title || state.title.length < 1) throw "Please enter a title";
    if (!state.slug || state.slug.length < 1) throw "Please enter a slug";
    const options = {
      ...state,
    };
    if (action === "create") {
      const data = await createEventMutation.mutateAsync(options);
      queryClient.invalidateQueries([
        "event-list",
        "admin-event-list",
        `event-${state.id}`,
      ]);
      if (data[0]) {
        const url = `/admin/events/${data[0].id}`;
        router.push(url);
      }
    }
    if (action === "update") {
      await updateEventMutation.mutateAsync(options);
      queryClient.invalidateQueries([
        "event-list",
        "admin-event-list",
        `event-${state.id}`,
      ]);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.promise(handleAction(), {
      loading: "Loading",
      success: "Event upserted!",
      error: (err) => err?.message ?? "Something went wrong" + err,
    });
  };

  const uploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files.length) {
      throw "Please select a particular file to upload!!";
    }
    const file = e.target.files[0]!;
    const fileExt = file.name.split(".").pop();
    const fileName = `${uuidv4()}.${fileExt}`;
    const { error } = await supabase.storage
      .from("events")
      .upload(fileName, file);
    if (error) throw error;
    const { publicURL, error: publicURLError } = supabase.storage
      .from("events")
      .getPublicUrl(fileName);
    if (publicURLError) throw publicURLError?.message;
    if (action === "create") {
      setState({
        ...state,
        image_url: publicURL!,
      });
    } else {
      await updateEventMutation.mutateAsync({
        id: state.id,
        image_url: publicURL!,
      });
    }
  };

  const uploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files.length) {
      throw "Please select a particular file to upload!!";
    }

    if (state?.files?.length && state.files.length >= 3) {
      throw "You can only upload 3 files";
    }
    const file = e.target.files[0]!;
    const fileExt = file.name.split(".").pop();
    const fileName = `${uuidv4()}.${fileExt}`;
    const { error } = await supabase.storage
      .from("events-files")
      .upload(fileName, file);
    if (error) {
      e.target.files = null;
      throw error;
    }
    const { publicURL, error: publicURLError } = supabase.storage
      .from("events-files")
      .getPublicUrl(fileName);
    if (publicURLError) throw publicURLError?.message;
    if (action === "create") {
      setState({
        ...state,
        files: [...state.files!, publicURL!],
      });
    } else {
      await updateEventMutation.mutateAsync({
        id: state.id,
        files: [...state.files!, publicURL!],
      });
    }
  };

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    toast.promise(uploadImage(e), {
      loading: "Loading",
      success: () => {
        router.reload();
        return "Image updated";
      },
      error: (err) => err?.message ?? err,
    });
  };

  const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    toast.promise(uploadFile(e), {
      loading: "Loading",
      success: () => {
        router.reload();
        return "Files updated";
      },
      error: (err) => err?.message ?? err,
    });
  };

  const renderFileUploader = (file: any, index: number) => {
    return (
      <div>
        <label
          htmlFor={`file-${index}`}
          className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
        >
          File
        </label>
        <div className="mt-1 sm:mt-0 sm:col-span-2">
          <div className="max-w-lg flex justify-center px-6 pt-5 pb-6 h-40 border-2 border-gray-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              {!file && (
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                >
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              {file && file !== "" && (
                <div>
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
                </div>
              )}
              {!file && (
                <div>
                  <div className="flex justify-center text-sm text-gray-600">
                    <label
                      htmlFor={`file-${index}`}
                      className="relative cursor-pointer bg-white rounded-md font-medium text-yellow-600 hover:text-yellow-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-yellow-500"
                    >
                      <span>Upload a file</span>
                      <input
                        id={`file-${index}`}
                        name={`file-${index}`}
                        type="file"
                        className="sr-only"
                        onChange={handleUploadFile}
                      />
                    </label>
                  </div>
                  <p className="text-xs text-gray-500">Any file extension</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <form
      className="space-y-8 divide-y divide-gray-200"
      onSubmit={handleSubmit}
    >
      <div className="space-y-8 divide-y divide-gray-200 sm:space-y-5">
        <div>
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Event
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              This information will be display on save.
            </p>
          </div>

          <div className="mt-6 sm:mt-5 space-y-6 sm:space-y-5">
            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                Title
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm">
                  <input
                    type="text"
                    name="title"
                    id="title"
                    className="flex-1 block w-full focus:ring-yellow-500 focus:border-yellow-500 min-w-0 rounded-md sm:text-sm border-gray-300"
                    value={state.title}
                    onChange={(e) =>
                      setState({ ...state, title: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="slug"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                Slug
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm">
                  <input
                    type="text"
                    name="slug"
                    id="slug"
                    className="flex-1 block w-full focus:ring-yellow-500 focus:border-yellow-500 min-w-0 rounded-md sm:text-sm border-gray-300"
                    value={state.slug}
                    onChange={(e) =>
                      setState({ ...state, slug: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="startDate"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                Start Date
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm">
                  <input
                    type="date"
                    name="startDate"
                    id="startDate"
                    className="flex-1 block w-full focus:ring-yellow-500 focus:border-yellow-500 min-w-0 rounded-md sm:text-sm border-gray-300"
                    value={state.startDate}
                    onChange={(e) =>
                      setState({ ...state, startDate: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="endDate"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                End Date
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm">
                  <input
                    type="date"
                    name="endDate"
                    id="endDate"
                    className="flex-1 block w-full focus:ring-yellow-500 focus:border-yellow-500 min-w-0 rounded-md sm:text-sm border-gray-300"
                    value={state.endDate}
                    onChange={(e) =>
                      setState({ ...state, endDate: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="time"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                Time
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm">
                  <input
                    type="text"
                    name="time"
                    id="time"
                    className="flex-1 block w-full focus:ring-yellow-500 focus:border-yellow-500 min-w-0 rounded-md sm:text-sm border-gray-300"
                    value={state.time}
                    onChange={(e) =>
                      setState({ ...state, time: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                Description
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg w-full flex rounded-md shadow-sm border-gray-300 border">
                  <AdminHtmlInput
                    key="description"
                    value={state.description}
                    onChange={(val) => setState({ ...state, description: val })}
                  />
                </div>
              </div>
            </div>
            <EventDescription description={state.description ?? ""} />

            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="location"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                Location
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm border-gray-300 border">
                  <AdminHtmlInput
                    key="location"
                    value={state.location}
                    onChange={(locationValue) =>
                      setState({ ...state, location: locationValue })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="more_information"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                More Information
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm">
                  <input
                    type="text"
                    name="more_information"
                    id="more_information"
                    className="flex-1 block w-full focus:ring-yellow-500 focus:border-yellow-500 min-w-0 rounded-md sm:text-sm border-gray-300"
                    value={state.more_information}
                    onChange={(e) =>
                      setState({ ...state, more_information: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="register"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                Register
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm">
                  <input
                    type="text"
                    name="register"
                    id="register"
                    className="flex-1 block w-full focus:ring-yellow-500 focus:border-yellow-500 min-w-0 rounded-md sm:text-sm border-gray-300"
                    value={state.register}
                    onChange={(e) =>
                      setState({ ...state, register: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                Email
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm">
                  <input
                    type="text"
                    name="email"
                    id="email"
                    className="flex-1 block w-full focus:ring-yellow-500 focus:border-yellow-500 min-w-0 rounded-md sm:text-sm border-gray-300"
                    value={state.email}
                    onChange={(e) =>
                      setState({ ...state, email: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">
                Catchment
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm">
                  <select
                    id="location"
                    name="location"
                    className="flex-1 block w-full focus:ring-yellow-500 focus:border-yellow-500 min-w-0 rounded-md sm:text-sm border-gray-300"
                    defaultValue={state.catchment}
                    value={state.catchment}
                    onChange={(e) =>
                      setState({ ...state, catchment: e.target.value })
                    }
                  >
                    <option>Te Waitemataa / Waitemataa Harbour</option>
                    <option>Te Manukaa / Manukau Harbour</option>
                    <option>Te Tai-o-Reehua / Tasman Sea</option>
                    <option>Kaipara Moana / Kaipara Harbour</option>
                    <option>Te Moana-nui-a-Toi / Hauraki Gulf</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">
                Topic Area
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm">
                  <select
                    id="location"
                    name="location"
                    className="flex-1 block w-full focus:ring-yellow-500 focus:border-yellow-500 min-w-0 rounded-md sm:text-sm border-gray-300"
                    defaultValue={state.topic_area}
                    value={state.topic_area}
                    onChange={(e) =>
                      setState({ ...state, topic_area: e.target.value })
                    }
                  >
                    <option>Natural Enviroment</option>
                    <option>Built Enviroment</option>
                    <option>Communities Coast</option>
                    <option>Transport</option>
                    <option>Energy Industry</option>
                    <option>Economy</option>
                    <option>Food</option>
                    <option>Te Puawaitanga oo Te Taatai</option>
                    <option>Whaanau</option>
                    <option>Arts Cutlure</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="lng"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                Lng
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm">
                  <input
                    type="number"
                    name="lng"
                    id="lng"
                    className="flex-1 block w-full focus:ring-yellow-500 focus:border-yellow-500 min-w-0 rounded-md sm:text-sm border-gray-300"
                    value={state.lng}
                    onChange={(e) =>
                      setState({ ...state, lng: +e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="lat"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                Lat
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm">
                  <input
                    type="number"
                    name="lat"
                    id="lat"
                    className="flex-1 block w-full focus:ring-yellow-500 focus:border-yellow-500 min-w-0 rounded-md sm:text-sm border-gray-300"
                    value={state.lat}
                    onChange={(e) =>
                      setState({ ...state, lat: +e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="file-upload"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                Image
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                  <div className="space-y-1 text-center">
                    {(!state.image_url || state.image_url === "") && (
                      <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        stroke="currentColor"
                        fill="none"
                        viewBox="0 0 48 48"
                        aria-hidden="true"
                      >
                        <path
                          d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                    {state.image_url && state.image_url !== "" && (
                      <Image
                        width={48}
                        height={48}
                        className="h-[48] w-[48]"
                        src={state?.image_url ?? ""}
                        alt=""
                      />
                    )}
                    <div className="flex text-sm text-gray-600">
                      <label
                        htmlFor="file-upload"
                        className="relative cursor-pointer bg-white rounded-md font-medium text-yellow-600 hover:text-yellow-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-yellow-500"
                      >
                        <span>Upload a file</span>
                        <input
                          id="file-upload"
                          name="file-upload"
                          type="file"
                          className="sr-only"
                          onChange={handleUploadImage}
                        />
                      </label>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF</p>
                  </div>
                </div>
              </div>
            </div>

            {Object.values(EventAccessibility).map((value) => (
              <div
                key={value}
                className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5"
              >
                <label
                  htmlFor={value}
                  className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
                >
                  {value}
                </label>
                <div className="mt-1 sm:mt-0 sm:col-span-2">
                  <Switch
                    checked={state[value] !== undefined ? state[value]! : false}
                    onChange={() =>
                      setState({
                        ...state,
                        [value]: !state[value],
                      })
                    }
                    className={clsx(
                      state[value] ? "bg-yellow-500" : "bg-gray-200",
                      "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
                    )}
                  >
                    <span className="sr-only">Use setting</span>
                    <span
                      aria-hidden="true"
                      className={clsx(
                        state[value] ? "translate-x-5" : "translate-x-0",
                        "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                      )}
                    />
                  </Switch>
                </div>
              </div>
            ))}

            {Object.values(EventFormat).map((value) => (
              <div
                key={value}
                className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5"
              >
                <label
                  htmlFor={value}
                  className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
                >
                  {value}
                </label>
                <div className="mt-1 sm:mt-0 sm:col-span-2">
                  <Switch
                    checked={state[value] !== undefined ? state[value]! : false}
                    onChange={() =>
                      setState({
                        ...state,
                        [value]: !state[value],
                      })
                    }
                    className={clsx(
                      state[value] ? "bg-yellow-500" : "bg-gray-200",
                      "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
                    )}
                  >
                    <span className="sr-only">Use setting</span>
                    <span
                      aria-hidden="true"
                      className={clsx(
                        state[value] ? "translate-x-5" : "translate-x-0",
                        "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                      )}
                    />
                  </Switch>
                </div>
              </div>
            ))}

            {Object.values(EventType).map((value) => (
              <div
                key={value}
                className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5"
              >
                <label
                  htmlFor={value}
                  className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
                >
                  {value}
                </label>
                <div className="mt-1 sm:mt-0 sm:col-span-2">
                  <Switch
                    checked={state[value] !== undefined ? state[value]! : false}
                    onChange={() =>
                      setState({
                        ...state,
                        [value]: !state[value],
                      })
                    }
                    className={clsx(
                      state[value] ? "bg-yellow-500" : "bg-gray-200",
                      "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
                    )}
                  >
                    <span className="sr-only">Use setting</span>
                    <span
                      aria-hidden="true"
                      className={clsx(
                        state[value] ? "translate-x-5" : "translate-x-0",
                        "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                      )}
                    />
                  </Switch>
                </div>
              </div>
            ))}

            {Object.values(EventSwitch).map((value) => (
              <div
                key={value}
                className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5"
              >
                <label
                  htmlFor={value}
                  className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
                >
                  {value}
                </label>
                <div className="mt-1 sm:mt-0 sm:col-span-2">
                  <Switch
                    checked={state[value] !== undefined ? state[value]! : false}
                    onChange={() =>
                      setState({
                        ...state,
                        [value]: !state[value],
                      })
                    }
                    className={clsx(
                      state[value] ? "bg-yellow-500" : "bg-gray-200",
                      "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
                    )}
                  >
                    <span className="sr-only">Use setting</span>
                    <span
                      aria-hidden="true"
                      className={clsx(
                        state[value] ? "translate-x-5" : "translate-x-0",
                        "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                      )}
                    />
                  </Switch>
                </div>
              </div>
            ))}

            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="lat"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                Video URL
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm">
                  <input
                    type="text"
                    name="videoUrl"
                    id="videoUrl"
                    className="flex-1 block w-full focus:ring-yellow-500 focus:border-yellow-500 min-w-0 rounded-md sm:text-sm border-gray-300"
                    value={state.videoUrl}
                    onChange={(e) =>
                      setState({ ...state, videoUrl: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
              <label
                htmlFor="videoDescription"
                className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2"
              >
                Video description
              </label>
              <div className="mt-1 sm:mt-0 sm:col-span-2">
                <div className="max-w-lg flex rounded-md shadow-sm border-gray-300 border">
                  <AdminHtmlInput
                    key="videoDescription"
                    value={state.videoDescription}
                    onChange={(videoDescription) =>
                      setState({ ...state, videoDescription })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-8 py-8">
              {renderFileUploader(state.files ? state.files[0] : null, 0)}
              {renderFileUploader(state.files ? state.files[1] : null, 1)}
              {renderFileUploader(state.files ? state.files[2] : null, 2)}
            </div>
          </div>
        </div>
      </div>
      <div className="pt-5">
        <div className="flex justify-end">
          <Link
            href="/admin"
            className="bg-white py-2 px-4 border border-gray-300 rounded-md
            shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50
            focus:outline-none focus:ring-2 focus:ring-offset-2
            focus:ring-yellow-500"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md hover:text-white bg-yellow-500 hover:bg-brown-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
          >
            Save
          </button>
        </div>
      </div>
    </form>
  );
};
