import type { APIRoute } from 'astro';

export const prerender = true;

const productionBody = `User-agent: *
Allow: /

Sitemap: https://joris.wtf/sitemap-index.xml

# https://llmstxt.org
# https://joris.wtf/llms.txt
`;

const stagingBody = `User-agent: *
Disallow: /
`;

export const GET: APIRoute = () => {
	const body =
		import.meta.env.PUBLIC_SITE_ENV === 'staging' ? stagingBody : productionBody;
	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
		},
	});
};
