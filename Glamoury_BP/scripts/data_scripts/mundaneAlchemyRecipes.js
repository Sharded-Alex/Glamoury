export const mundaneAlchemyRecipes = {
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
  }
}