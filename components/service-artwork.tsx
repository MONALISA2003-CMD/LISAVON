import "server-only";
import { readFileSync } from "node:fs";
import path from "node:path";
import { ArtworkFrame } from "./artwork-frame";
import { InteractiveStudy } from "./interactive-study";

const studies: Record<string, [string, string]> = {
  "ai-automation": ["01-connected-workflow", "Connected workflow"],
  "rag-assistants": ["02-knowledge-workspace", "The knowledge workspace"],
  "ai-assistants": ["03-helpful-conversation", "The helpful conversation"],
  "software": ["04-product-studio", "The digital product studio"],
  "web-development": ["05-website-collection", "The website collection"],
  "mobile-apps": ["06-cab-booking", "The cab booking experience"],
  "business-systems": ["07-operations-workspace", "The operations workspace"],
  "api-development": ["08-connected-applications", "Connected applications"],
  "digital": ["09-customer-journey", "The customer journey"],
  "seo": ["10-search-discovery", "Search discovery workspace"],
  "social-media": ["11-social-campaign", "The social campaign studio"],
  "paid-search": ["12-campaign-performance", "The campaign performance desk"],
  "campaign-measurement": ["13-campaign-measurement", "Campaign measurement"]
};

// All files are authored and checked into the repository. Scope their SVG styles
// and identifiers before embedding them in the page.
function prepareArtwork(file: string) {
  const prefix = "study-" + file.slice(0, 2) + "-";
  let svg = readFileSync(path.join(process.cwd(), "public", "visuals", file + ".svg"), "utf8");
  svg = svg.replace(/id="([^"]+)"/g, (_, id: string) => 'id="' + prefix + id + '"')
    .replace(/url\(#([^)]+)\)/g, (_, id: string) => "url(#" + prefix + id + ")")
    .replace(/href="#([^"]+)"/g, (_, id: string) => 'href="#' + prefix + id + '"')
    .replace(/aria-labelledby="([^"]+)"/g, (_, ids: string) => 'aria-labelledby="' + ids.split(" ").map(id => prefix + id).join(" ") + '"')
    .replace(/<style>([\s\S]*?)<\/style>/g, (_, css: string) => {
      const names = [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map(match => match[1]);
      for (const name of names) {
        css = css.replace(new RegExp("@keyframes\\s+" + name + "\\b", "g"), "@keyframes " + prefix + name)
          .replace(new RegExp("(animation:\\s*)" + name + "\\b", "g"), "$1" + prefix + name);
      }
      css = css.replace(/\.([a-zA-Z][\w-]*)/g, ".artwork-svg .$1");
      return "<style>" + css + "</style>";
    })
    .replace("<svg ", '<svg class="artwork-svg" ');
  return svg;
}

export function ServiceArtwork({ study }: { study: string }) {
  const entry = studies[study];
  if (!entry) return null;
  if (study === "software" || study === "web-development" || study === "mobile-apps" || study === "social-media") {
    return <ArtworkFrame caption={entry[1]} source={"/visuals/" + entry[0] + ".svg"}><InteractiveStudy study={study} /></ArtworkFrame>;
  }
  return <ArtworkFrame caption={entry[1]} source={"/visuals/" + entry[0] + ".svg"}>
    <div dangerouslySetInnerHTML={{ __html: prepareArtwork(entry[0]) }} />
  </ArtworkFrame>;
}
