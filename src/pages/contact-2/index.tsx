import PageMeta from "@/seo/PageMeta";
import ContactDetails from "@/pages/contact-2/sections/ContactDetails";

export default function Contact2Page() {
  return (
    <>
      <PageMeta
        title="Studio Contact | H Moni"
        description="Connect directly with H Moni Digital Studio in Khulna, Bangladesh for digital product design and web development inquiries."
      />
      <div className="pt-85">
        <div className="at-banner-thumb overflow-hidden scale-up-img pt-md-0 pt-20">
          <img
            className="img-cover scale-up"
            data-speed=".8"
            src="/assets/imgs/pages/img-166.webp"
            alt="H Moni Digital Studio workspace banner"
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

