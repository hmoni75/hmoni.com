import PageMeta from "@/seo/PageMeta";
import NotFoundMessage from "@/pages/not-found/sections/NotFoundMessage";
import ClientLogos from "@/pages/not-found/sections/ClientLogos";

export default function NotFoundPage() {
  return (
    <>
      <PageMeta title="H Moni - 404" />
      <NotFoundMessage />
      <ClientLogos />
    </>
  );
}

