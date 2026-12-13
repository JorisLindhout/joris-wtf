import { projectPath } from './slugs';

type Gtag = (...args: unknown[]) => void;

function trackPageView(path: string): void {
	if (typeof window === 'undefined') return;
	const gtag = (window as Window & { gtag?: Gtag }).gtag;
	if (typeof gtag !== 'function') return;
	gtag('event', 'page_view', {
		page_path: path,
		page_location: `${location.origin}${path}`,
		page_title: document.title,
	});
}

/** Replace the current history entry with a project document URL. Never pushState. */
export function replaceProjectPath(slug: string): void {
	if (typeof history === 'undefined' || typeof location === 'undefined') return;
	const next = projectPath(slug);
	if (location.pathname === next && !location.hash && !location.search) return;
	history.replaceState(history.state, '', next);
	trackPageView(next);
}
