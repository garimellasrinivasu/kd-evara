import { redirect } from "next/navigation";

// Mission and values now live on the Leadership and vision page.
export default function MissionValues() {
  redirect("/about/leadership#vision");
}
