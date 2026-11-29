import LocationPage, { locationMetadata } from "@/components/LocationPage";
import { LOCATIONS } from "@/data/locations";

const location = LOCATIONS.find((l) => l.slug === "karkhano-market")!;

export const metadata = locationMetadata(location);

export default function Page() {
  return <LocationPage location={location} />;
}
