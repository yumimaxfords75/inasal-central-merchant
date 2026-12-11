import type { Config } from 'tailwindcss';
export default { content: ['./src/**/*.{ts,tsx}'], theme: { extend: { colors: { brand: { yellow: '#F5C400', ink: '#171717', green: '#477A45' } } } }, plugins: [] } satisfies Config;
