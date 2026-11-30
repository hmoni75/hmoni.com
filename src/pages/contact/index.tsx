import PageMeta from "@/seo/PageMeta";
import ContactForm from "@/pages/contact/sections/ContactForm";
import ContactGallery from "@/pages/contact/sections/ContactGallery";

export default function ContactPage() {
  return (
    <>
      <PageMeta title="H Moni - Contact" />
      <ContactForm />
      <ContactGallery />
    </>
  );
}

