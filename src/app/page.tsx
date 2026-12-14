import HeroVideo from "@/components/home/hero-video";
import { HomeFaq, HomePartners, HomeProject } from "@/components/home/sections";
import { HomeAbout, HomeApproach, HomeClients, HomeCta, HomePlatforms, HomeServices } from "@/components/home/v3";

export default function HomePage() {
  return (
    <>
      <HeroVideo />
      <HomeAbout />
      <HomeServices />
      <HomeApproach />
      <HomePlatforms />
      <HomeProject />
      <HomeClients />
      <HomePartners />
      <HomeFaq />
      <HomeCta />
    </>
  );
}
