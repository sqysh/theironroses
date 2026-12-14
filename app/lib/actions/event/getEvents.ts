import { events } from "../../constants/site-data";

export async function getEvents() {
  return { data: events };
}
