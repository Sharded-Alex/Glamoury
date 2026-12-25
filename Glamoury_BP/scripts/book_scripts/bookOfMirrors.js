export const allUnlockTags = [
  // Info snippets and "story"
  "glmr:fledgling",
  "glmr:natural_dust",
  "glmr:fledgling_alchemist",
  "glmr:fledgling_flower_alchemist",
]
export const scribedBooks = {
  "mundane_alchemy": {
    "title": "Mundane Alchemy",
    "author": "Book of Mirrors",
    "pages": []
  }
}

export const progressionPickups = {
  "glmr:natural_ash": {
    "required": [ "glmr:fledgling" ],
    "tag": "glmr:natural_dust",
    "unlocks": [
      "Natural Ash"
    ]
  }
}
export const progressionItemHeld = {
  "glmr:guide": {
    "tag": "glmr:fledgling",
    "unlocks": [
      "Practical Witchcraft"
    ]
  },
  "glmr:natural_ash": {
    "required": [ "glmr:fledgling" ],
    "tag": "glmr:natural_dust",
    "unlocks": [
      "Natural Ash"
    ]
  },
  "minecraft:potion": {
    "required": [ "glmr:fledgling", 'glmr:natural_dust' ],
    "tag": "glmr:fledgling_alchemist",
    "unlocks": [
      "Mundane Alchemy"
    ]
  },
  "minecraft:red_mushroom": {
    "required": [ "glmr:fledgling_alchemist" ],
    "tag": "glmr:fledgling_flower_alchemist",
    "unlocks": [
      "Suspicious Brewing"
    ]
  },
  "minecraft:brown_mushroom": {
    "required": [ "glmr:fledgling_alchemist" ],
    "tag": "glmr:fledgling_flower_alchemist",
    "unlocks": [
      "Suspicious Brewing"
    ]
  }
}

// The Book of Mirrors is a discovery focused guidebook that explains the mechanics of Glamyr as an add-on
// entryTag - the tag that makes sure that this entry can be read.
// hintTag - the tag that points out that the entryTag is unavailable BUT a related tag exists that the player DOES have. A defined hintTag means a hint string array and an entryTag MUST exist. It'll get funky if not.
// Both of the above are optional. Buttons have counterparts to determine whether it will show as hidden or point to a hint.
export const bookOfMirrors = {
  "preface": {
    "title": "Book of Mirrors",
    "lines": [
      "Welcome to the Book of Mirrors, a general and not always comprehensive guide to witchery and glamour. This book is designed to guide witches to magical discovery and lightly explain alot of things as well. It also serves as a library of information about items connected to witchcraft, magical practices and powers to be aware of. Of course, the keywords here are §cdiscovery§r and §clightly§r.",
      "",
      "The Book of Mirrors fills up as you collect items, perform new forms of witchcraft that might need a little more context and discover ways of doing things. What this tome will NOT do is tell a fledgling how to dance a Fae's Game as soon as they turn the page. Witches are expected to explore and experiment on their own and slowly, the book will open to you like flowers at dawn. It will also almost certainly get you killed, devoured and/or lost in foreign realms if you are not careful.",
      "",
      "With all this said, witchcraft can be a powerful aid with enough dedication and care. There are times when it can be tedious or mysterious but it is fundamentally a tool to be used for a witch's purpose. If you do not know how to progress in your craft, look for \"Entry Hints\".",
      "\n"
    ],
    "buttons": [
      {
        "unlockTag": "glmr:fledgling",
        "name": "Practical Witchcraft",
        "icon": "textures/blocks/sapling_oak.png",
        "toPage": "practical_witchery.preface"
      },
      {
        "unlockTag": "glmr:fledgling_alchemist",
        "hintTag": "glmr:natural_ash",
        "name": "Alchemy",
        "icon": "textures/items/potion_bottle_damageBoost.png",
        "toPage": "alchemy.preface"
      }
    ]
  },

  // Practical Witchcraft
  "practical_witchery.preface": {
    "title": "Practical Witchcraft",
    "lines": [
      "Some magickal workings fall into somewhat neat groupings. This mostly has nothing to do with what they do but how they're done (otherwise the groupings fall apart). Practical witchcraft focuses on magick related to indivual items and, as a result, includes what that item actually does.",
      "",
      "This section usually lists down mystical items that are borne from mundane crafts (crafting tables, furnaces, etc). However, as you progress and come across new items, you may see entries here that stem from more occult means of crafting/acquisition. That simply means that there is more to that item than it simply existing, and its powers do not conform to a single kind of magical working.",
      "\n"
    ],
    "buttons": [
      {
        "unlockTag": "glmr:natural_dust",
        "hintButtonTag": "glmr:fledgling",
        "name": "Natural Ash",
        "icon": "textures/items/powders/natural_ash.png",
        "toPage": "practical_witchery.natural_ash"
      },
      {
        "name": "Back",
        "icon": "textures/ui/book_arrowleft_default.png",
        "toPage": "preface"
      }
    ]
  },
  "practical_witchery.natural_ash": {
    "entryTag": "glmr:natural_dust",
    "hintTag": "glmr:fledgling",
    "title": "Natural Ash",
    "hint": [
      "Saplings, when burned in campfires or furnaces, are said to leave peculiar ashes. Maybe I should try doing that and see where it takes me.",
      "\n"
    ],
    "lines": [
      "Natural Ash is ash collected from saplings burned in furnaces and campfires. It has transmutative properties that allow it to be considered really important. In fact, witches consider it the true gateway to witchery and, by extension, Glamyr.",
      "",
      "There are three ways Natural Ash is useful:",
      " (-) To turn §aWheat Seeds§r into §dEnchanted Seeds§r in a Crafting Table,",
      " (-) As THE most important catalyst in the most transformative Craft, §dAlchemy§r, and",
      " (-) As a potential material in §doccult rituals§r, specifically in §atransformative§r rituals.",
      "",
      "Natural Ash can be crafted in Crafting Tables too. It is good practice for witches to keep some Natural Ash lying around. Alchemist and earth-focused ritualist witches seem to burn through the stuff.",
      "\n"
    ],
    "buttons": [
      {
        "name": "Back",
        "icon": "textures/ui/book_arrowleft_default.png",
        "toPage": "practical_witchery.preface"
      }
    ]
  },
  
  // Alchemy
  "alchemy.preface": {
    "title": "The Alchemies",
    "lines": [
      "The Craft of Transformation, Transmutation, Cures and Poisons, both material and metaphysical, is not a particularly difficult path to follow. At least, not initially. Like many things, there are steps to potentially trip and fall down.",
      "\n"
    ],
    "buttons": [
      {
        "unlockTag": "glmr:fledgling_alchemist",
        "hintButtonTag": "glmr:natural_dust",
        "name": "Mundane Alchemy",
        "icon": "textures/items/potion_bottle_healthBoost.png",
        "toPage": "alchemy.mundane_alchemy"
      },
      {
        "name": "Back",
        "icon": "textures/ui/book_arrowleft_default.png",
        "toPage": "preface"
      }
    ]
  },
  "alchemy.mundane_alchemy": {
    "entryTag": "glmr:fledgling_alchemist",
    "hintTag": "glmr:natural_dust",
    "title": "Mundane Alchemy",
    "hint": [
      "Cauldrons have been a traditional part of alchemy since, well, forever. The cauldrons you are used to do not have the capacity to create potions though. Or, to be more specific, that is what §oyou§r believe. Clearly, you've never tried using natural ash on a cauldron full of water with literally anything in it. If that isn't a form of alchemy, nothing is.",
      "",
      "Bottling and holding the contents might reveal something, or maybe studying a potion.",
      "\n"
    ],
    "lines": [
      "Mundane Alchemy is a very simple form of a deeper Craft. It can only be used to create ordinary potions but that is §oalready§r a powerful use-case because of the differences it has with a Brewing Stand.",
      "",
      "Cauldrons are the primary tool of Mundane Alchemy. Simply fill it with water, ensure it is over a campfire (not a soul fire one), a magma block or an ordinary fire and you're half way done. The next step is to throw items in the Cauldron of water and then use natural ash on it. Something will happen because even if the recipe doesn't exist, there will be a reaction. Luckily, following any vanilla potion recipe should be alright.",
      "",
      "Brewing this way does not need Blaze Powder or netherwarts (netherwarts should just be avoided in general, unless you have use for Awkward Potions on its own). This style also follows the principle of splashing, lingering, strengthening and lengthening (where possible and where allowed), so simply adding the necessary ingredients that do this §aalong with the reagent§r is enough. A simple recipe I always use when teaching is the §cPotion of Weakness§r. Simply throw in a Fermented Spider Eye, use your natural ash and whoosh! A single bottle of Weakness waiting to be drunk. If I wanted a §cSplash Potion of Weakness§r instead, I would've thrown in Fermented Spider Eye and Gunpowder.",
      "",
      "There are drawbacks to Mundane Alchemy though; the principle of corruption does not work, so dropping in Fermented Spider Eye as an addition to a recipe like it is Gunpowder will practically always give Thick Potion. Speaking of Thick Potion, Mundane Alchemy always works, in that the reagent(s) are always consumed. However, recipes seen as invalid will give Thick Potion so interpret it as you will.",
      "",
      "An additional but important thing to note is that, on your own, the conversion rate with Mundane Alchemy is 1 bucket of water to 1 bottle of potion. When you have caught the eyes of certain powers that influence certain things, the chances of you getting more than 1 bottle from this process gets higher but until then, this is law. if an opinion is necessary though, a bottle is better than none.",
      "\n"
    ],
    "buttons": [
      {
        "unlockTag": "glmr:fledgling_flower_alchemist",
        "hintButtonTag": "glmr:fledgling_alchemist",
        "name": "Suspicious Brewing",
        "icon": "textures/items/suspicious_stew.png",
        "toPage": "alchemy.mundane_alchemy.flowers"
      },
      {
        "name": "Back",
        "icon": "textures/ui/book_arrowleft_default.png",
        "toPage": "alchemy.preface"
      }
    ]
  },
  "alchemy.mundane_alchemy.flowers": {
    "entryTag": "glmr:fledgling_flower_alchemist",
    "hintTag": "glmr:fledgling_alchemist",
    "title": "Suspicious Brewing",
    "hint": [
      "Normal potion reagents are fairly specific things. Like really, who thinks to brew the tears of a Ghast? What genuinely possessed someone to try drinking Blaze Powder infused water? It really is baffling.",
      "",
      "All the same, there have been tamer attempts at infusing 'magic' or 'effects' in normal foods with suspicious soup. The name says it all really, but it really makes you wonder... could Mundane Alchemy have some variation? I doubt it. I don't see stew coming up out of the Cauldron anytime soon but maybe...",
      "",
      "The secret would definitely hide in the things that all suspicious stews have in common.",
      "\n",
    ],
    "lines": [
      "Mundane Alchemy relies on vanilla recipes. That is what unimaginative alchemists who don't understand that flowers are important will tell you. Suspicious Stews exist, and there are Mundane Alchemy recipes that seem to draw on and utilize these concepts.",
      "",
      "Experimentation is the king of discovery (and the killer of the careless, but ignore that last bit for now) so I will not take the joys of discovery away from you by giving you all the recipes. That sounds boring. However, I will impart on you 4 important hints:",
      "(-) §cRed Mushrooms§r never create anything nice and tasty.",
      "(-) §nBrown Mushrooms§r never create anything bad and disgusting.",
      "(-) §cRed Mushrooms§r and §nBrown Mushrooms§r together is a crime.",
      "(-) §6Glowstone Dust§r and §mRedstone Dust§r do not mix well with flowers and mushrooms.",
      "",
      "Equipped with that knowledge, I'm sure you will fox out any mysteries Mundane Alchemy has for you. And one more thing: the stew flowers may be necessary as you experiment but an additional flower type or so isn't always illegal.",
      "\n"
    ],
    "buttons": [
      {
        "name": "Back",
        "icon": "textures/ui/book_arrowleft_default.png",
        "toPage": "alchemy.mundane_alchemy"
      }
    ]
  },

  // Jumps to this every time players click a hidden entry
  "hidden_secret": {
    "title": "Hidden Entry",
    "lines": [
      "The nature of this entry is obscured to you. Continue to interact with the various Crafts and wonders of Glamyr and eventually, it will reveal itself to you.",
      "\n"
    ],
    "buttons": [
      {
        "name": "Back",
        "icon": "textures/ui/book_arrowleft_default.png"
      }
    ]
  }
}