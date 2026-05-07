import { Helmet } from "react-helmet-async";

function SEO({ title }) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta
        name="description"
        content="Multi-language React Blog Platform"
      />
    </Helmet>
  );
}

export default SEO;