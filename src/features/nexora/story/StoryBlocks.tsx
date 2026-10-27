import { ContentBlockView, type CalloutLabels } from "@/components/content/ContentBlocks";
import type { Locale } from "@/config/locales";
import type { Source, StoryBlock } from "@/lib/content/schema";
import { BitExplorer, type BitsLabels } from "./BitExplorer";
import { DefinitionExplorer, type ExplorerLabels } from "./DefinitionExplorer";
import { FloatBits, type FloatLabels } from "./FloatBits";
import { Huffman, type HuffmanLabels } from "./Huffman";
import { KeyExchange, type KeyExchangeLabels } from "./KeyExchange";
import { Scheduler, type SchedulerLabels } from "./Scheduler";
import { Timeline } from "./Timeline";
import { TuringMachine, type TuringLabels } from "./TuringMachine";

type StoryBlocksProps = {
  locale: Locale;
  blocks: readonly StoryBlock[];
  sources: readonly Source[];
  calloutLabels: CalloutLabels;
  explorerLabels: ExplorerLabels;
  bitsLabels: BitsLabels;
  keyExchangeLabels: KeyExchangeLabels;
  turingLabels: TuringLabels;
  floatLabels: FloatLabels;
  huffmanLabels: HuffmanLabels;
  schedulerLabels: SchedulerLabels;
};

/**
 * Composes a chapter from narrative blocks. New story-specific blocks are
 * added to the schema (storyBlockSchema) and handled here.
 */
export function StoryBlocks({
  locale,
  blocks,
  sources,
  calloutLabels,
  explorerLabels,
  bitsLabels,
  keyExchangeLabels,
  turingLabels,
  floatLabels,
  huffmanLabels,
  schedulerLabels,
}: StoryBlocksProps) {
  return blocks.map((block, index) => {
    switch (block.type) {
      case "timeline":
        return <Timeline key={index} locale={locale} block={block} sources={sources} />;
      case "definitionExplorer":
        return <DefinitionExplorer key={index} block={block} labels={explorerLabels} />;
      case "bits":
        return <BitExplorer key={index} block={block} labels={bitsLabels} />;
      case "keyExchange":
        return <KeyExchange key={index} block={block} labels={keyExchangeLabels} />;
      case "turingMachine":
        return <TuringMachine key={index} block={block} labels={turingLabels} />;
      case "floatBits":
        return <FloatBits key={index} block={block} labels={floatLabels} />;
      case "huffman":
        return <Huffman key={index} block={block} labels={huffmanLabels} />;
      case "scheduler":
        return <Scheduler key={index} block={block} labels={schedulerLabels} />;
      default:
        return <ContentBlockView key={index} locale={locale} block={block} calloutLabels={calloutLabels} sources={sources} />;
    }
  });
}
