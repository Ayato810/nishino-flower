import { MantineProvider } from "@mantine/core";
import AppShellLayout from "./AppShellLayout";
import { theme } from "./theme";
import "@mantine/core/styles.css";
import { Head } from "@inertiajs/react";

export default function Layout({ children }: { children: any }) {
  return (
    <>
      <Head title="Nishino Flower" />
      <MantineProvider
        theme={theme}
        defaultColorScheme="dark"
        forceColorScheme="dark"
      >
        <AppShellLayout>{children}</AppShellLayout>
      </MantineProvider>
    </>
  );
}
