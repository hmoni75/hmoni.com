import PageMeta from "@/seo/PageMeta";
import NotFoundMessage from "@/pages/not-found/sections/NotFoundMessage";
import ClientLogos from "@/pages/not-found/sections/ClientLogos";

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="404 — Page Not Found | H Moni"
        description="The requested page could not be found. Search projects and articles or return to H Moni's homepage."
        noindex
      />
      <NotFoundMessage />
      <ClientLogos />
    </>
  );
}

