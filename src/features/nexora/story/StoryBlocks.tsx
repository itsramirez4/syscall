import { ContentBlockView, type CalloutLabels } from "@/components/content/ContentBlocks";
import type { Source, StoryBlock } from "@/lib/content/schema";
import { DefinitionExplorer, type ExplorerLabels } from "./DefinitionExplorer";
import { Timeline } from "./Timeline";

type StoryBlocksProps = {
  blocks: readonly StoryBlock[];
  sources: readonly Source[];
  calloutLabels: CalloutLabels;
  explorerLabels: ExplorerLabels;
};

/**
 * Composes a chapter from narrative blocks. New story-specific blocks are
 * added to the schema (storyBlockSchema) and handled here.
 */
export function StoryBlocks({ blocks, sources, calloutLabels, explorerLabels }: StoryBlocksProps) {
  return blocks.map((block, index) => {
    switch (block.type) {
      case "timeline":
        return <Timeline key={index} block={block} sources={sources} />;
      case "definitionExplorer":
        return <DefinitionExplorer key={index} block={block} labels={explorerLabels} />;
      default:
        return <ContentBlockView key={index} block={block} calloutLabels={calloutLabels} sources={sources} />;
    }
  });
}
