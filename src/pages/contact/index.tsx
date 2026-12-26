import PageMeta from "@/seo/PageMeta";
import ContactForm from "@/pages/contact/sections/ContactForm";
import ContactGallery from "@/pages/contact/sections/ContactGallery";

export default function ContactPage() {
  return (
    <>
      <PageMeta
        title="Contact | H Moni"
        description="Reach out to H Moni to discuss UI/UX design, brand identity, or full-stack web engineering projects."
      />
      <ContactForm />
      <ContactGallery />
    </>
  );
}

