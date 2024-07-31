import { useEffect, useRef } from 'react';

export default function useIntersectionObserver() {
	const elementsRef = useRef<(HTMLElement | null)[]>([]);

	const options: IntersectionObserverInit = {
		root: null,
		rootMargin: '0px',
		threshold: 0.1
	};

	useEffect(() => {
		const observer = new IntersectionObserver((entries, observer) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					if (entry.target instanceof HTMLElement) {
						entry.target.classList.remove('wait-to-enter');
						observer.unobserve(entry.target);
					}
				}
			});
		}, options);

		elementsRef.current.forEach(element => {
			if (element) {
				observer.observe(element);
			}
		});

		return () => {
			observer.disconnect();
		};
	}, [options]);

	return elementsRef;
}