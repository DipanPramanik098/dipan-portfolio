import { FaGithub, FaHackerrank } from "react-icons/fa6";

import {
    SiLeetcode,
    SiGeeksforgeeks,
    SiCodechef,
    SiCodeforces,
} from "react-icons/si";

import { Code2 } from "lucide-react";

export const codingProfiles = [
    {
        id: "github",
        name: "GitHub",
        username: "DipanPramanik098",
        baseUrl: "https://github.com/",
        icon: FaGithub,
        color: "var(--text-heading)",
        featured: true,
        liveStats: true,
    },

    {
        id: "leetcode",
        name: "LeetCode",
        username: "",
        baseUrl: "https://leetcode.com/u/",
        icon: SiLeetcode,
        color: "#FFA116",
        featured: true,
        liveStats: true,
    },

    {
        id: "gfg",
        name: "GeeksforGeeks",
        username: "",
        baseUrl: "https://www.geeksforgeeks.org/user/",
        icon: SiGeeksforgeeks,
        color: "#2F8D46",
        featured: false,
        liveStats: false,
    },

    {
        id: "hackerrank",
        name: "HackerRank",
        username: "",
        baseUrl: "https://www.hackerrank.com/profile/",
        icon: FaHackerrank,
        color: "#00EA64",
        featured: false,
        liveStats: false,
    },

    {
        id: "codechef",
        name: "CodeChef",
        username: "",
        baseUrl: "https://www.codechef.com/users/",
        icon: SiCodechef,
        color: "#B88960",
        featured: false,
        liveStats: false,
    },

    {
        id: "codeforces",
        name: "Codeforces",
        username: "",
        baseUrl: "https://codeforces.com/profile/",
        icon: SiCodeforces,
        color: "#1F8ACB",
        featured: false,
        liveStats: false,
    },

    {
        id: "code360",
        name: "Code360",
        username: "",
        baseUrl: "https://www.naukri.com/code360/profile/",
        icon: Code2,
        color: "#F97316",
        featured: false,
        liveStats: false,
    },
];

// Get all available coding profiles
export function getActiveProfiles() {
    return codingProfiles.filter(
        (profile) => profile.username.trim() !== ""
    );
}

// Get a specific coding profile
export function getCodingProfile(id) {
    return codingProfiles.find(
        (profile) => profile.id === id
    );
}

// Get featured coding profiles
export function getFeaturedProfiles() {
    return getActiveProfiles().filter(
        (profile) => profile.featured
    );
}

// Get profiles configured for live statistics
export function getLiveProfiles() {
    return getActiveProfiles().filter(
        (profile) => profile.liveStats
    );
}

// Generate profile URL
export function getProfileUrl(id) {
    const profile = getCodingProfile(id);

    if (!profile?.username.trim()) {
        return "";
    }

    return `${profile.baseUrl}${encodeURIComponent(
        profile.username.trim()
    )}`;
}

// Check coding profile availability
export function hasCodingProfiles() {
    return getActiveProfiles().length > 0;
}