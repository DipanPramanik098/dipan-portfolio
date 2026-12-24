// Extract YouTube Video ID

export function getYouTubeId(url) {
    if (!url) return null;

    try {
        const parsedUrl = new URL(url);

        const hostname = parsedUrl.hostname;

        let videoId = null;

        // Short YouTube URL
        if (hostname === "youtu.be") {
            videoId = parsedUrl.pathname.split("/")[1];
        }

        // Standard YouTube URL
        if (
            hostname === "youtube.com" ||
            hostname === "www.youtube.com" ||
            hostname === "m.youtube.com"
        ) {
            if (parsedUrl.pathname === "/watch") {
                videoId = parsedUrl.searchParams.get("v");
            }

            // YouTube Shorts or Embed URL
            const parts = parsedUrl.pathname.split("/");

            if (parts[1] === "shorts" || parts[1] === "embed") {
                videoId = parts[2];
            }
        }

        // Validate extracted ID
        return /^[a-zA-Z0-9_-]{11}$/.test(videoId ?? "")
            ? videoId
            : null;

    } catch {
        return null;
    }
}


// Generate playable video source

export function getVideoSource(video) {
    if (!video?.url?.trim()) {
        return null;
    }

    if (video.type === "youtube") {
        const videoId = getYouTubeId(video.url);

        if (!videoId) return null;

        return `https://www.youtube-nocookie.com/embed/${videoId}`;
    }

    if (video.type === "local") {
        return video.url.trim();
    }

    return null;
}


// Check video availability

export function hasIntroVideo(video) {
    return Boolean(getVideoSource(video));
}