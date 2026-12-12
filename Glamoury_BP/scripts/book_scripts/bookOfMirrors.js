const allUnlockTags = [
  // Info snippets and "story"
  "glmr:curiosity",
  "glmr:fledgling",

  // Entries
  "glmr-entry:natural_ash"
]

export const bookOfMirrors = {
  "preface": {
    "pageType": "sui",
    "actionTag": "glmr:curiosity",
    "title": "Book of Mirrors",
    "lines": [
      "Welcome to the Book of Mirrors, a general and not always comprehensive guide to witchery and glamour. This book is designed to guide witches to magical discovery and lightly explain alot of things as well. It also serves as a library of information about items connected to witchcraft, magical practices and powers to be aware of. Of course, the keywords here are §cdiscovery§r and §clightly§r.",
      "\n",
      "The Book of Mirrors fills up as you collect items, perform new forms of witchcraft that might need a little more context and discover ways of doing things. What this tome will NOT do is tell a fledgling how to dance a Fae's Game as soon as they turn the page. Witches are expected to explore and experiment on their own and slowly, the book will open to you like flowers at dawn. It will also almost certainly get you killed, devoured and/or lost in foreign realms if you are not careful.",
      "\n",
      "That aside, if you want to at least attempt this craft, it is simple. The witches of old started with only §aa sapling§r and §ca bonfire§r. You will do the same: §dcook a sapling and gather the dust that remains§r.",
      "\n"
    ],
    "buttons": [
      {
        "unlockTag": "glmr:fledgling",
        "name": "Practical Witchcraft",
        "icon": "textures/items/oak_sapling.png",
        "toPage": "practical.preface"
      },
      {
        "name": "Item Entries",
        "icon": "textures/items/stick.png",
        "toPage": "entries.items"
      }
    ]
  },

  // Jumps to this every time players click a hidden entry
  "hidden_secret": {
    "actionTag": false,
    "title": "Hidden Entry",
    "lines": [
      "The nature of this entry is obscured to you. Continue to interact with the various aspects and wonders of Glamyr and eventually, it will reveal itself to you."
    ],
    "buttons": [
      {
        "name": "Back",
        "icon": "textures/ui/book_arrowleft_default.png",
        "toPage": "entry.1"
      }
    ]
  }
}