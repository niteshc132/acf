import { initPlasmicLoader } from "@plasmicapp/loader-nextjs";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { env } from "./env/client.mjs";
import { SanityPostContent } from "./components/SanityPostContent";
import VideoPlayer from "./components/VideoPlayer";
import { Videos } from "./components/Videos";
import { ImageSlider } from "./components/ImageSlider";
import { ImageCarousel } from "./components/ImageCarousel";
export const PLASMIC = initPlasmicLoader({
  projects: [
    {
      id: env.NEXT_PUBLIC_PLASMIC_PROJECT_ID, // ID of a project you are using
      token: env.NEXT_PUBLIC_PLASMIC_PROJECT_TOKEN, // API token for that project
    },
  ],
  // Fetches the latest revisions, whether or not they were unpublished!
  // Disable for production to ensure you render only published changes.
  preview: env.NEXT_PUBLIC_PLASMIC_PREVIEW === true,
});

PLASMIC.registerComponent(Header, {
  name: "Header",
  props: {},
});

PLASMIC.registerComponent(Footer, {
  name: "Footer",
  props: {},
});
PLASMIC.registerComponent(SanityPostContent, {
  name: "SanityPostContent",
  props: { postId: "string" },
});
PLASMIC.registerComponent(VideoPlayer, {
  name: "VideoPlayer",
  props: { url: "string" },
});

PLASMIC.registerComponent(Videos, {
  name: "Videos",
  props: {},
});
PLASMIC.registerComponent(ImageSlider, {
  name: "ImageSlider",
  props: {
    header: "string",
    name: "string",
    desc: "string",
    title: "string",
    image: "string",
  },
});
PLASMIC.registerComponent(ImageCarousel, {
  name: "ImageCarousel",
  props: {
    images: "object",
  },
});
