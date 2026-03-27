export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* The CMS injects original head assets in the page container */}
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
