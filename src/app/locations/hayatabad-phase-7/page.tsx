import LocationPage, { locationMetadata } from "@/components/LocationPage";
import { LOCATIONS } from "@/data/locations";

const location = LOCATIONS.find((l) => l.slug === "hayatabad-phase-7")!;

export const metadata = locationMetadata(location);

export default function Page() {
  return <LocationPage location={location} />;
}
