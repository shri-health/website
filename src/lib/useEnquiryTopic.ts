"use client";

import { useSyncExternalStore } from "react";
import { enquiryTopic, type EnquiryTopic } from "@/content/topics";

type NavigationLike = EventTarget;

/**
 * Re-read the address whenever it changes. Plan cards link to `?about=<id>#enquiry`
 * on the same page, which changes the URL without a reload, so the topic must
 * follow it. The Navigation API reports every URL change; browsers without it
 * fall back to checking shortly after a click.
 */
function subscribe(onChange: () => void) {
  const nav = (window as Window & { navigation?: NavigationLike }).navigation;
  window.addEventListener("popstate", onChange);
  if (nav) {
    nav.addEventListener("currententrychange", onChange);
    return () => {
      window.removeEventListener("popstate", onChange);
      nav.removeEventListener("currententrychange", onChange);
    };
  }
  const timers: ReturnType<typeof setTimeout>[] = [];
  const afterClick = () => timers.push(setTimeout(onChange, 100), setTimeout(onChange, 500));
  document.addEventListener("click", afterClick);
  return () => {
    window.removeEventListener("popstate", onChange);
    document.removeEventListener("click", afterClick);
    timers.forEach(clearTimeout);
  };
}

const topicId = () => new URLSearchParams(window.location.search).get("about");

/**
 * The enquiry topic named by `?about=` in the address, if any. Pages are
 * static, so the server render has none and the browser fills it in.
 */
export function useEnquiryTopic(): EnquiryTopic | undefined {
  return enquiryTopic(useSyncExternalStore(subscribe, topicId, () => null));
}
