import { cookies } from "next/headers";
import {
  SUBSCRIPTION_ACTIVE_VALUE,
  SUBSCRIPTION_COOKIE_NAME,
} from "./constants";

export async function isSubscribed(): Promise<boolean> {
  const cookieStore = await cookies();
  return (
    cookieStore.get(SUBSCRIPTION_COOKIE_NAME)?.value ===
    SUBSCRIPTION_ACTIVE_VALUE
  );
}
