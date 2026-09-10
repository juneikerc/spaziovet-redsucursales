import { websiteData } from "@/website/config";

/**
 * Removes ALL query parameters from a URL and adds only the configured UTM parameters
 * @param url The original URL that may contain any query parameters
 * @returns The URL with all parameters removed and only UTM parameters added
 */
export function addUtmParams(url: string): string {
  try {
    // Handle empty or invalid URLs
    if (!url || typeof url !== "string") {
      return url;
    }

    // Remove Google redirect prefix if present
    let cleanUrl = url;
    if (url.startsWith("/url?q=")) {
      // Extract the actual URL from Google redirect
      const urlMatch = url.match(/\/url\?q=([^&]+)/);
      if (urlMatch && urlMatch[1]) {
        cleanUrl = decodeURIComponent(urlMatch[1]);
      }
    }

    // Create URL object
    const urlObj = new URL(cleanUrl);

    // Create new params object (this removes ALL existing parameters)
    const params = new URLSearchParams();

    // Add only UTM parameters from config
    if (websiteData.utm) {
      params.set("utm_source", websiteData.utm.source);
      params.set("utm_medium", websiteData.utm.medium);
      params.set("utm_campaign", websiteData.utm.campaign);
    }

    // Update the URL with only UTM parameters
    urlObj.search = params.toString();

    return urlObj.toString();
  } catch (error) {
    // If URL parsing fails, return original URL
    console.warn("Failed to parse URL:", url, error);
    return url;
  }
}

/**
 * Removes all UTM parameters from a URL without adding new ones
 * @param url The URL to clean
 * @returns The URL without UTM parameters
 */
export function removeUtmParams(url: string): string {
  try {
    if (!url || typeof url !== "string") {
      return url;
    }

    const urlObj = new URL(url);
    const params = new URLSearchParams(urlObj.search);

    const utmParamsToRemove = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "utm_id",
    ];

    utmParamsToRemove.forEach((param) => {
      params.delete(param);
    });

    urlObj.search = params.toString();

    return urlObj.toString();
  } catch (error) {
    console.warn("Failed to parse URL:", url, error);
    return url;
  }
}
