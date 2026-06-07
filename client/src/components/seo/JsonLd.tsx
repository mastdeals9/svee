import { useEffect } from 'react';

type JsonLdValue = Record<string, unknown> | Record<string, unknown>[];

export function useJsonLd(id: string, data: JsonLdValue | null | undefined) {
  useEffect(() => {
    if (!data) return;

    document.getElementById(id)?.remove();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.text = JSON.stringify(data);
    document.head.appendChild(script);

    return () => {
      document.getElementById(id)?.remove();
    };
  }, [id, data]);
}
