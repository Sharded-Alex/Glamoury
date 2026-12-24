export const mundaneAlchemyRecipes = {
  // Vanilla recipes
  // Natural Ash serves as an Awkward Potion substitute
  "minecraft:nether_wart": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:awkward"
    }
  },
  "minecraft:fermented_spider_eye": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      },
      // Extends the potion
      "minecraft:redstone": {
        "overwriteEffectType": {
          "minecraft:weakness": "minecraft:long_weakness"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:weakness"
    }
  },
  "minecraft:sugar": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      },
      // Extends the potion
      "minecraft:redstone": {
        "overwriteEffectType": {
          "minecraft:swiftness": "minecraft:long_swiftness"
        }
      },
      // Strengthens the potion
      "minecraft:glowstone_dust": {
        "overwriteEffectType": {
          "minecraft:swiftness": "minecraft:strong_swiftness"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:swiftness"
    }
  },
  "minecraft:rabbit_foot": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      },
      // Extends the potion
      "minecraft:redstone": {
        "overwriteEffectType": {
          "minecraft:leaping": "minecraft:long_leaping"
        }
      },
      // Strengthens the potion
      "minecraft:glowstone_dust": {
        "overwriteEffectType": {
          "minecraft:leaping": "minecraft:strong_leaping"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:leaping"
    }
  },
  "minecraft:blaze_powder": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      },
      // Extends the potion
      "minecraft:redstone": {
        "overwriteEffectType": {
          "minecraft:strength": "minecraft:long_strength"
        }
      },
      // Strengthens the potion
      "minecraft:glowstone_dust": {
        "overwriteEffectType": {
          "minecraft:strength": "minecraft:strong_strength"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:strength"
    }
  },
  "minecraft:glistering_melon_slice": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      },
      // Strengthens the potion
      "minecraft:glowstone_dust": {
        "overwriteEffectType": {
          "minecraft:healing": "minecraft:strong_healing"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:healing"
    }
  },
  "minecraft:spider_eye": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      },
      // Extends the potion
      "minecraft:redstone": {
        "overwriteEffectType": {
          "minecraft:poison": "minecraft:long_poison"
        }
      },
      // Strengthens the potion
      "minecraft:glowstone_dust": {
        "overwriteEffectType": {
          "minecraft:poison": "minecraft:strong_poison"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:poison"
    }
  },
  "minecraft:ghast_tear": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      },
      // Extends the potion
      "minecraft:redstone": {
        "overwriteEffectType": {
          "minecraft:regeneration": "minecraft:long_regeneration"
        }
      },
      // Strengthens the potion
      "minecraft:glowstone_dust": {
        "overwriteEffectType": {
          "minecraft:regeneration": "minecraft:strong_regeneration"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:regeneration"
    }
  },
  "minecraft:magma_cream": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      },
      // Extends the potion
      "minecraft:redstone": {
        "overwriteEffectType": {
          "minecraft:fire_resistance": "minecraft:long_fire_resistance"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:fire_resistance"
    }
  },
  "minecraft:pufferfish": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      },
      // Extends the potion
      "minecraft:redstone": {
        "overwriteEffectType": {
          "minecraft:water_breathing": "minecraft:long_water_breathing"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:water_breathing"
    }
  },
  "minecraft:golden_carrot": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      },
      // Extends the potion
      "minecraft:redstone": {
        "overwriteEffectType": {
          "minecraft:nightvision": "minecraft:long_nightvision"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:nightvision"
    }
  },
  "minecraft:turtle_helmet": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      },
      // Extends the potion
      "minecraft:redstone": {
        "overwriteEffectType": {
          "minecraft:turtle_master": "minecraft:long_turtle_master"
        }
      },
      // Strengthens the potion
      "minecraft:glowstone_dust": {
        "overwriteEffectType": {
          "minecraft:turtle_master": "minecraft:strong_turtle_master"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:turtle_master"
    }
  },
  "minecraft:phantom_membrane": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      },
      // Extends the potion
      "minecraft:redstone": {
        "overwriteEffectType": {
          "minecraft:slow_falling": "minecraft:long_slow_falling"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:slow_falling"
    }
  },
  "minecraft:ice_ball": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      },
      // Extends the potion
      "minecraft:redstone": {
        "overwriteEffectType": {
          "minecraft:freezing": "minecraft:long_freezing"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:freezing"
    }
  },
  "minecraft:breeze_rod": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:wind_charged"
    }
  },
  "minecraft:web": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:weaving"
    }
  },
  "minecraft:stone": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:infested"
    }
  },
  "minecraft:slime": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      // Turns the potion into a Lingering Potion
      "minecraft:dragon_breath": {
        "overwriteDeliveryType": {
          "Consume": "ThrownLingering",
          "ThrownSplash": "ThrownLingering"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:oozing"
    }
  },

  // Flower Recipes
  "minecraft:brown_mushroom": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      "minecraft:allium": {
        "overwriteEffectType": {
          "minecraft:mundane": "minecraft:fire_resistance"
        }
      },
      "minecraft:oxeye_daisy": {
        "overwriteEffectType": {
          "minecraft:mundane": "minecraft:regeneration"
        }
      },
      "minecraft:cornflower": {
        "overwriteEffectType": {
          "minecraft:mundane": "minecraft:leaping"
        }
      },
      "minecraft:poppy": {
        "overwriteEffectType": {
          "minecraft:mundane": "minecraft:nightvision"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:mundane"
    }
  },
  "minecraft:red_mushroom": {
    "augments": {
      // Turns the potion into a Splash Potion
      "minecraft:gunpowder": {
        "overwriteDeliveryType": {
          "Consume": "ThrownSplash"
        }
      },
      "minecraft:wither_rose": {
        "overwriteEffectType": {
          "minecraft:mundane": "minecraft:wither"
        }
      },
      "minecraft:lily_of_the_valley": {
        "overwriteEffectType": {
          "minecraft:mundane": "minecraft:poison"
        }
      },
      "minecraft:red_tulip": {
        "overwriteEffectType": {
          "minecraft:mundane": "minecraft:weakness"
        }
      },
      "minecraft:orange_tulip": {
        "overwriteEffectType": {
          "minecraft:mundane": "minecraft:weakness"
        }
      },
      "minecraft:white_tulip": {
        "overwriteEffectType": {
          "minecraft:mundane": "minecraft:weakness"
        }
      },
      "minecraft:pink_tulip": {
        "overwriteEffectType": {
          "minecraft:mundane": "minecraft:weakness"
        }
      }
    },
    "baseResult": {
      "deliveryType": "Consume",
      "effectType": "minecraft:mundane"
    }
  },
}

export const potionTypeColors = {
  "awkward": {
    red: 56/255,
    green: 93/255,
    blue: 198/255
  },
  "mundane": {
    red: 56/255,
    green: 93/255,
    blue: 198/255
  },
  "thick": {
    red: 56/255,
    green: 93/255,
    blue: 198/255
  },
  "swiftness": {
    red: 51/255,
    green: 235/255,
    blue: 255/255
  },
  "slowness": {
    red: 139/255,
    green: 175/255,
    blue: 224/255
  },
  "strength": {
    red: 255/255,
    green: 199/255,
    blue: 0/255
  },
  "healing": {
    red: 248/255,
    green: 36/255,
    blue: 35/255
  },
  "harming": {
    red: 169/255,
    green: 101/255,
    blue: 106/255
  },
  "weakness": {
    red: 72/255,
    green: 77/255,
    blue: 72/255
  },
  "poison": {
    red: 135/255,
    green: 163/255,
    blue: 99/255
  },
  "leaping": {
    red: 253/255,
    green: 255/255,
    blue: 132/255
  },
  "wither": {
    red: 115/255,
    green: 97/255,
    blue: 86/255
  },
  "regeneration": {
    red: 205/255,
    green: 92/255,
    blue: 171/255
  },
  "fire_resistance": {
    red: 255/255,
    green: 153/255,
    blue: 0/255
  },
  "water_breathing": {
    red: 152/255,
    green: 218/255,
    blue: 192/255
  },
  "invisibility": {
    red: 246/255,
    green: 246/255,
    blue: 246/255
  },
  "nightvision": {
    red: 194/255,
    green: 255/255,
    blue: 102/255
  },
  "slow_falling": {
    red: 254/255,
    green: 234/255,
    blue: 214/255
  },
  "infested": {
    red: 140/255,
    green: 155/255,
    blue: 140/255
  },
  "oozing": {
    red: 153/255,
    green: 255/255,
    blue: 163/255
  },
  "weaving": {
    red: 120/255,
    green: 105/255,
    blue: 90/255
  },
  "wind_charged": {
    red: 189/255,
    green: 201/255,
    blue: 255/255
  },
  "freezing": {
    red: 158/255,
    green: 238/255,
    blue: 238/255
  }
}