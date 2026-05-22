
import { serviceDictionary } from "@akanjs/dictionary";

import type { Hihelloany522926Endpoint } from "./hihelloany522926.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<Hihelloany522926Endpoint>((fn) => ({}))
  .translate({});
