import { Hero } from "@/components/sections/hero";
import { GetStarted } from "@/components/sections/get-started";
import { Departments } from "@/components/sections/departments";
import { ServicesOverview } from "@/components/sections/services-overview";
import { Locations } from "@/components/sections/locations";
import { Specialist } from "@/components/sections/specialist";
import { Welcome } from "@/components/sections/welcome";
import { Quality } from "@/components/sections/quality";
import { AccessingCare } from "@/components/sections/accessing-care";
import { Icu } from "@/components/sections/icu";
import { Stories } from "@/components/sections/stories";
import { News } from "@/components/sections/news";
import { CtaBanner } from "@/components/sections/cta-banner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <GetStarted />
      <Departments />
      <ServicesOverview />
      <Locations />
      <Specialist />
      <Welcome />
      <Quality />
      <AccessingCare />
      <Icu />
      <Stories />
      <News />
      <CtaBanner />
    </>
  );
}
