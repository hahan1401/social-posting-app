import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		colors: {
  			background: 'rgba(var(--background) / <alpha-value>)',
  			foreground: 'rgba(var(--foreground) / <alpha-value>)',
  			card: {
  				DEFAULT: 'rgba(var(--card) / <alpha-value>)',
  				foreground: 'rgba(var(--card-foreground) / <alpha-value>)'
  			},
  			popover: {
  				DEFAULT: 'rgba(var(--popover) / <alpha-value>)',
  				foreground: 'rgba(var(--popover-foreground) / <alpha-value>)'
  			},
  			primary: {
  				DEFAULT: 'rgba(var(--secondary) / <alpha-value>)',
  				foreground: 'rgba(var(--secondary-foreground) / <alpha-value>)'
  			},
  			secondary: {
  				DEFAULT: 'rgba(var(--primary) / <alpha-value>)',
  				foreground: 'rgba(var(--primary-foreground) / <alpha-value>)'
  			},
  			muted: {
  				DEFAULT: 'rgba(var(--muted) / <alpha-value>)',
  				foreground: 'rgba(var(--muted-foreground) / <alpha-value>)'
  			},
  			accent: {
  				DEFAULT: 'rgba(var(--accent) / <alpha-value>)',
  				foreground: 'rgba(var(--accent-foreground) / <alpha-value>)'
  			},
  			destructive: {
  				DEFAULT: 'rgba(var(--destructive) / <alpha-value>)',
  				foreground: 'rgba(var(--destructive-foreground) / <alpha-value>)'
  			},
  			border: 'rgba(var(--border) / <alpha-value>)',
  			input: 'rgba(var(--input) / <alpha-value>)',
  			ring: 'rgba(var(--ring) / <alpha-value>)',
  			chart: {
  				'1': 'rgba(var(--chart-1) / <alpha-value>)',
  				'2': 'rgba(var(--chart-2) / <alpha-value>)',
  				'3': 'rgba(var(--chart-3) / <alpha-value>)',
  				'4': 'rgba(var(--chart-4) / <alpha-value>)',
  				'5': 'rgba(var(--chart-5) / <alpha-value>)'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
