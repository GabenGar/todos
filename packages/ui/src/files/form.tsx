import { useState } from "react";
import {
  calculateHashes,
  type ISupportedHash,
  supportedHashes,
} from "@repo/core/hashes";
import type { IProgress } from "@repo/core/progress";
import { sleep } from "@repo/core/utils";
import type { IFileOverview } from "@repo/ui/files";
import { FormClient, type IFormEvent } from "@repo/ui/forms";
import {
  InputSectionCheckBoxes,
  InputSectionFile,
} from "@repo/ui/forms/sections";
import { ProgressBar } from "@repo/ui/progress";
import { StopWatch } from "@repo/ui/timer";
import { UIError } from "#errors";
import { useTranslation } from "#hooks";

interface IFileFormProps {
  id: string;
  onSuccess: ( overview: IFileOverview ) => Promise< void >;
}

export function FileForm( { id, onSuccess }: IFileFormProps ) {
  const { t } = useTranslation();
  const [ progress, changeProgress ] = useState< IProgress >();
  const FIELD = {
    FILE: {
      name: "file",
      label: t( ( t ) => t.file[ "analyze-form" ].fields.file.label ),
    },
    HASHES: {
      name: "hashes",
      label: t( ( t ) => t.file[ "analyze-form" ].fields[ "hashes" ].label ),
    },
  } as const;
  type IFieldName = ( typeof FIELD )[ keyof typeof FIELD ][ "name" ];

  async function handleProgress( current: number, total: number ) {
    changeProgress( ( oldProgress ) => {
      if ( ! oldProgress ) {

        return { current, total };
      }

      if ( current === oldProgress.current ) {
        return oldProgress;
      }

      const oldRatio = oldProgress.current / oldProgress.total;
      const currentRatio = current / total;
      const increment = currentRatio - oldRatio;
      const incrementThreshold = 0.1;

      if ( increment < incrementThreshold ) {
        
        return { current, total };
      }

      return oldProgress;
    } );
    await sleep()
  }

  async function handleSubmit( event: IFormEvent< IFieldName > ) {
    const elements = event.currentTarget.elements;
    const hashElementOrElements = elements.namedItem( "hashes" ) as
      | RadioNodeList
      | HTMLInputElement;

    if ( ! hashElementOrElements ) {
      throw new UIError(
        t( ( t ) => t.file[ "analyze-form" ].errors[ "at-least-one-hash" ] ),
      );
    }

    const selectedHashes = new Set< ISupportedHash >();
    // the hashing function will reject unknown hashes down the line anyway
    if ( hashElementOrElements instanceof Element ) {
      selectedHashes.add( hashElementOrElements.value as ISupportedHash );
    } else {
      for ( const element of hashElementOrElements ) {
        if ( ! element.checked ) {
          continue;
        }

        selectedHashes.add( element.value as ISupportedHash );
      }
    }

    const filesInput = event.currentTarget.elements.file;
    const files = filesInput.files;

    if ( files === null ) {
      return;
    }

    // biome-ignore lint/style/noNonNullAssertion: blah
    const file = files.item( 0 )!;

    changeProgress( { current: 0, total: file.size } );

    const { hashes } = await calculateHashes(
      file,
      selectedHashes,
      handleProgress,
    );
    const overview = { file, hashes } satisfies IFileOverview;

    await onSuccess( overview );
    changeProgress( undefined );
  }

  return (
    <FormClient< IFieldName >
      id={ id }
      onReset={ async () => changeProgress( undefined ) }
      onSubmit={ handleSubmit }
      submitButton={ () => t( ( t ) => t.file[ "analyze-form" ].submit ) }
      progressElement={
        ! progress
          ? undefined
          : ( progressID, formState ) => (
              <ProgressBar
                id={ progressID }
                total={ progress.total }
                current={ progress.current }
              >
                <span>
                  { t( ( t ) => t.file[ "analyze-form" ].submitting ) }
                </span>
                { formState.status === "initializing" ? (
                  <span>0</span>
                ) : (
                  <StopWatch
                    startTime={ formState.startTime }
                    endTime={
                      ! ( formState.status === "ready" )
                        ? undefined
                        : formState.endTime
                    }
                  />
                ) }
              </ProgressBar>
            )
      }
    >
      { ( formID ) => (
        <>
          <InputSectionFile
            id={ `${ formID }-${ FIELD.FILE.name }` }
            form={ formID }
            name={ FIELD.FILE.name }
            label={ FIELD.FILE.label }
            multiple={ false }
            required
          />

          <InputSectionCheckBoxes
            id={ `${ formID }-${ FIELD.HASHES.name }` }
            form={ formID }
            name={ FIELD.HASHES.name }
            legend={ FIELD.HASHES.label }
            summary={ t(
              ( t ) => t.file[ "analyze-form" ].fields.hashes.total,
              {
                count: supportedHashes.size,
              },
            ) }
            checkboxes={ Array.from( supportedHashes.values() ).map(
              ( hashType ) => {
                return {
                  label: hashType,
                  value: hashType,
                  isChecked: true,
                };
              },
            ) }
          />
        </>
      ) }
    </FormClient>
  );
}
