import "./globals.css";

export const metadata = {
  title: "Yellowstone Beneath the Surface",
  description:
    "Explore the volcanic forces, hydrothermal systems, and geological features that make Yellowstone National Park unique.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}