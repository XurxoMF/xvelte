const mode = import.meta.env.MODE;
export const ssr = mode === "ssr-node" || mode === "ssr-bun" || mode === "ssg";
export const prerender = mode === "ssg";
