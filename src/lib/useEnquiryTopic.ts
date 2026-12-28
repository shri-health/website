"use client";

import { useSyncExternalStore } from "react";
import { enquiryTopic, type EnquiryTopic } from "@/content/topics";

const noSubscribe = () => () => {};
const topicId = () => new URLSearchParams(window.location.search).get("about");

/**
 * The enquiry topic named by `?about=` in the address, if any. Pages are
 * static, so the server render has none and the browser fills it in.
 */
export function useEnquiryTopic(): EnquiryTopic | undefined {
  return enquiryTopic(useSyncExternalStore(noSubscribe, topicId, () => null));
}
