import React from "react";

const VideoPlayer: React.FC<{
  url: string;
}> = ({ url }) => {
  const isYoutube = url.includes("youtube");
  const isVimeo = url.includes("vimeo");
  const isFacebook = url.includes("facebook");

  const getId = () => {
    if (isYoutube || isFacebook) {
      return url.split("v=")[1];
    }
    if (isVimeo) {
      const split = url.split("/");
      return split[split.length - 1];
    }
    return "";
  };

  const getUrl = () => {
    if (isYoutube) {
      return `https://www.youtube.com/embed/${getId()}`;
    }
    if (isVimeo) {
      return `https://player.vimeo.com/video/${getId()}`;
    }
    if (isFacebook) {
      return `https://www.facebook.com/plugins/video.php?href=${url}`;
    }
    return "";
  };

  return (
    <iframe
      className="w-full h-full"
      title="Youtube player"
      sandbox="allow-same-origin allow-forms allow-popups allow-scripts allow-presentation"
      src={getUrl()}
    ></iframe>
  );
};

export default VideoPlayer;
