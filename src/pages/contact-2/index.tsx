import PageMeta from "@/seo/PageMeta";
import ContactDetails from "@/pages/contact-2/sections/ContactDetails";

export default function Contact2Page() {
  return (
    <>
      <PageMeta title="H Moni - Contact 2" />
      <div className="pt-85">
        <div className="at-banner-thumb overflow-hidden scale-up-img pt-md-0 pt-20">
          <img
            className="img-cover scale-up"
            data-speed=".8"
            src="/assets/imgs/pages/img-166.webp"
            alt="H Moni"
            width={1920}
            height={800}
            loading="lazy"
          />
        </div>
      </div>
      <ContactDetails />
    </>
  );
}

