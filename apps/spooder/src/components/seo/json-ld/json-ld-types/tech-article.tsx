import { DescriptionSection } from "@repo/ui/description-list";
import { useTranslation } from "#hooks";
import type { ITechArticleJSONLD } from "#lib/seo/json-ld/types";

interface IProps {
  jsonLD: ITechArticleJSONLD;
}

export function TechArticleJSONLD( { jsonLD }: IProps ) {
  const { t } = useTranslation();
  const { headline, datePublished, url } = jsonLD;

  return (
    <>
      <DescriptionSection
        dKey={t(t => t.seo["json-ld-overview"]["type-overview"]["tech-article"].headline)}
        dValue={headline}
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={t(t => t.seo["json-ld-overview"]["type-overview"]["tech-article"]["date-published"])}
        dValue={datePublished}
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={t(t => t.seo["json-ld-overview"]["type-overview"]["tech-article"].url)}
        dValue={url}
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />
    </>
  );
}
