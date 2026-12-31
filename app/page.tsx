import SocialLinks from "../components/SocialLinks";
import Tabs from "../components/Tabs";
import UniverseProfile from "../components/Universes";

export default async function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <main className="min-h-screen flex flex-col text-[#2d2d2d] md:py-12 px-6 pb-12">
        <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 pt-12 md:flex-row md:items-start md:justify-between md:gap-12 lg:max-w-6xl">
          <div className="md:max-w-[44rem] md:flex-1">
            <h1 className="mb-4 text-2xl font-semibold text-center md:text-left">
              Ankit Jangid
            </h1>
            <p className="mb-4 px-2 text-[#6d6d6d] md:px-0">
              Experienced in bridging physical and digital systems. Over my career, I have transitioned from developing foundational IoT hardware and sensor networks to leading the technical execution of enterprise digital twin platforms.
            </p>
            <p className="mb-4 px-2 text-[#6d6d6d] md:px-0">
              Outside of work output I like to read, run, motorbike.
            </p>
            <p className="mb-8 px-2 text-[#6d6d6d] md:px-0">
              I am always excited to learn through conversations, please feel free
              to reach out if you’d like to collaborate or chat!
            </p>
            <section className="flex justify-center md:justify-start">
              <SocialLinks />
            </section>
          </div>

          <div className="shrink-0">
            <UniverseProfile />
          </div>
        </section>
        <section className="mt-6">
          <Tabs />
        </section>
      </main>

      <footer className="text-center text-sm text-[#999] py-4">
        © {year} Ankit Jangid. All rights reserved.
      </footer>
    </>
  );
}
