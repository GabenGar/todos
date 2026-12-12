import { useState } from "react";
import { Overview, OverviewBody, OverviewHeader } from "@repo/ui/articles";
import { FileForm, FileOverview, type IFileOverview } from "@repo/ui/files";
import { Page } from "#components";
import { usePageTranslation } from "#hooks";
import { createGetStaticProps, getStaticExportPaths } from "#server";
import type { IPageNamespace } from "#translation";

const namespace = "page-file-analyzer" satisfies IPageNamespace;

function FileAnalyzerPage() {
  const { t } = usePageTranslation( namespace );
  const [ fileOverview, changeFileOverview ] = useState< IFileOverview >();
  const title = t( ( t ) => t.title );
  const heading = t( ( t ) => t.heading );
  const formID = "file-analyzer";

  return (
    <Page heading={ heading } title={ title }>
      <Overview headingLevel={ 2 }>
        { () => (
          <>
            <OverviewHeader isFilled>
              <FileForm
                id={ formID }
                onSuccess={ async ( overview ) =>
                  changeFileOverview( overview )
                }
              />
            </OverviewHeader>

            { ! fileOverview ? undefined : (
              <OverviewBody>
                <FileOverview headingLevel={ 3 } overview={ fileOverview } />
              </OverviewBody>
            ) }
          </>
        ) }
      </Overview>
    </Page>
  );
}

export const getStaticProps = createGetStaticProps( namespace );
export const getStaticPaths = getStaticExportPaths;

export default FileAnalyzerPage;
