"use server";

import { cookies, headers } from "next/headers";
import { redirect, RedirectType } from "next/navigation";
import {
  SUBSCRIPTION_ACTIVE_VALUE,
  SUBSCRIPTION_COOKIE_NAME,
} from "./constants";

async function getReturnPath(): Promise<string> {
  const referer = (await headers()).get("referer");
  if (!referer) return "/";

  try {
    const { pathname, search } = new URL(referer);
    return pathname.startsWith("//") ? "/" : `${pathname}${search}`;
  } catch {
    return "/";
  }
}

export async function subscribe() {
  const cookieStore = await cookies();
  cookieStore.set(SUBSCRIPTION_COOKIE_NAME, SUBSCRIPTION_ACTIVE_VALUE, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  redirect(await getReturnPath(), RedirectType.replace);
}

export async function unsubscribe() {
  const cookieStore = await cookies();
  cookieStore.delete(SUBSCRIPTION_COOKIE_NAME);
  redirect(await getReturnPath(), RedirectType.replace);
}
