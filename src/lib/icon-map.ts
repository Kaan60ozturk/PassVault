// A mapping of keywords to lucide icon names
// https://lucide.dev/
const iconMap: { [key: string]: string } = {
    "google": "Chrome",
    "chrome": "Chrome",
    "facebook": "Facebook",
    "instagram": "Instagram",
    "twitter": "Twitter",
    "x": "X",
    "linkedin": "Linkedin",
    "github": "Github",
    "gitlab": "Gitlab",
    "youtube": "Youtube",
    "spotify": "Spotify",
    "netflix": "Clapperboard",
    "amazon": "Amazon",
    "aws": "Cloud",
    "discord": "Discord",
    "slack": "Slack",
    "trello": "Trello",
    "figma": "Figma",
    "dropbox": "Dropbox",
    "drive": "FolderClosed",
    "mail": "Mail",
    "email": "Mail",
    "gmail": "Mail",
    "outlook": "Mail",
    "apple": "Apple",
    "windows": "AppWindow",
    "microsoft": "Microsoft",
    "bank": "Landmark",
    "shopping": "ShoppingCart",
    "oyun": "Gamepad2",
    "game": "Gamepad2",
    "steam": "Steam",
    "twitch": "Twitch",
    "reddit": "Reddit",
    "pinterest": "Pinterest",
    "adobe": "PenTool",
    "disney": "Sparkles",
    "wordpress": "WordPress",
};

/**
 * Returns a lucide icon name based on the app name.
 * @param appName The name of the application.
 * @returns A string representing the lucide icon name.
 */
export function getIconForAppName(appName: string): string {
    const lowerCaseAppName = appName.toLowerCase();
    for (const key in iconMap) {
        if (lowerCaseAppName.includes(key)) {
            return iconMap[key];
        }
    }
    return "AppWindow"; // Default icon
}
