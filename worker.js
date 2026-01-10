import { getAssetFromKV } from '@cloudflare/kv-asset-handler';

export default {
    async fetch(request, env, ctx) {
        try {
            return await getAssetFromKV(
                { request, waitUntil: ctx.waitUntil.bind(ctx) },
                { ASSET_NAMESPACE: env.__STATIC_CONTENT, ASSET_MANIFEST: env.__STATIC_CONTENT_MANIFEST }
            );
        } catch (e) {
            // For SPA routing, serve index.html for non-asset requests
            try {
                const notFoundRequest = new Request(new URL('/index.html', request.url).toString(), request);
                return await getAssetFromKV(
                    { request: notFoundRequest, waitUntil: ctx.waitUntil.bind(ctx) },
                    { ASSET_NAMESPACE: env.__STATIC_CONTENT, ASSET_MANIFEST: env.__STATIC_CONTENT_MANIFEST }
                );
            } catch {
                return new Response('Not Found', { status: 404 });
            }
        }
    }
};
