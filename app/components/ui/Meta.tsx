import Head from "next/head";

interface MetaProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
}

export default function Meta({
  title = "Khatabook - Simplify Finances",
  description = "Smart financial management app for your business",
  keywords = "finance, business, khatabook, accounting",
  image = "/site/logo/og-image.png",
  url = "https://yourdomain.com",
}: MetaProps) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
