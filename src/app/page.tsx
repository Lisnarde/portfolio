import { Heading, Lead, Pane, PaneBody, StatusBar, TileLayout } from "@/components/ui";

export default function Home() {
  return (
    <>
      <TileLayout
        main={
          <Pane title="~/README.md" variant="active" grow>
            <PaneBody padding="lg">
              <Heading>Salut, moi c&apos;est Bastien.</Heading>
              <Lead>Étudiant en BUT info, en alternance chez Helfrich. Le site est en construction.</Lead>
            </PaneBody>
          </Pane>
        }
      />
      <StatusBar items={["~/README.md"]} />
    </>
  );
}
