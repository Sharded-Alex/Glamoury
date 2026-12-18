export const allUnlockTags = [
  // Info snippets and "story"
  "glmr:curiosity",
  "glmr:fledgling",

  // Entries
  "glmr-entry:natural_ash"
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
  "minecraft:book": {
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
        "hintTag": "glmr:fledgling",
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
      "",
      "While there are other Crafts that transform and transmute, Alchemy focuses on these principles using tools like pots, Glamyr and fire. Alchemist witches brew regular potions, work with UUUU",
      "",
      "\n"
    ],
    "buttons": [
      {
        "name": "Back",
        "icon": "textures/ui/book_arrowleft_default.png",
        "toPage": "preface"
      }
    ]
  },

  // Jumps to this every time players click a hidden entry
  "hidden_secret": {
    "title": "Hidden Entry",
    "lines": [
      "The nature of this entry is obscured to you. Continue to interact with the various aspects and wonders of Glamyr and eventually, it will reveal itself to you.",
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