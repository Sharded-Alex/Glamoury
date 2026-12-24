import { world, Potions, MolangVariableMap, system, ItemStack } from "@minecraft/server";
import { mundaneAlchemyRecipes, potionTypeColors } from "./data_scripts/mundaneAlchemyRecipes.js";

// Points to blocks that WOULD emit heat. Probably.
const normalHeat = {
  "minecraft:fire": {},
  "minecraft:magma": {},
  "minecraft:lit_furnace": {},
  "minecraft:campfire": {
    "states": {
      "extinguished": "false"
    }
  },
  "minecraft:copper_campfire": {
    "states": {
      "extinguished": "false"
    }
  }
}
const soulHeat = {
  "minecraft:soul_fire": {},
  "minecraft:soul_campfire": {
    "states": {
      "extinguished": "false"
    }
  }
}
function checkHeat(block, heatType = "normal") {
  if (!block.isValid) {
    return false;
  }

  try {
    let blockBelow = block.below(1);
    let blockType = blockBelow.typeId;
    let blockStates = blockBelow.permutation.getAllStates();
  
    if (heatType == "normal") {
      if (normalHeat[blockType] == undefined) {
        return false;
      }

      let states = normalHeat[blockType].states;
      // No states means that the block is fine as is;
      if (states == undefined) {
        return true;
      }
      
      for (let [key, value] of Object.entries(states)) {
        if (blockStates[key] != value) {
          return false;
        }
      }
    }
    if (heatType == "soul") {
      if (soulHeat[blockType] == undefined) {
        return false;
      }

      let states = soulHeat[blockType].states;
      // No states means that the block is fine as is;
      if (states == undefined) {
        return true;
      }
      
      for (let [key, value] of Object.entries(states)) {
        if (blockStates[key] != value) {
          return false;
        }
      }
    }
  } catch (e) {
    console.warn("Some kind of error");
    console.warn(e);
    return false;
  }
}
function doSmokeParticles(block, potionType) {
  let particlePos = block.center();
  let particleMap = new MolangVariableMap();
  let color = null;
  
  for (let [k, c] of Object.entries(potionTypeColors)) {
    if (potionType.endsWith(k)) {
      color = c;
      break;
    }
  }

  if (color == null) {
    return;
  }
  // Set particle properties
  particleMap.setColorRGB("variable.potion_color", color);
  // Spawn particles
  block.dimension.spawnParticle("glmr:mutate_brew", particlePos, particleMap);
  // Play sounds
  block.dimension.playSound("cauldron.explode", particlePos, {
    pitch: 1.25
  });
  block.dimension.playSound("random.potion.brewed", particlePos, {
    pitch: 0.75
  });
}

function generateMundaneAlchemyResult(block, cauldron, itemType, augments) {
  cauldron.fillLevel = 2;
  // Check if ingredient exists in pool; if not, thick Potion
  if (itemType == null) {
    cauldron.setPotion(Potions.resolve("minecraft:thick", "Consume"));
    doSmokeParticles(block, "minecraft:thick");
    return;
  }
  let ingredientRecipe = JSON.parse(JSON.stringify(mundaneAlchemyRecipes[itemType]));
  let intendedResult = ingredientRecipe.baseResult;
  let baseAugments = ingredientRecipe.augments;

  let invalidElement = false;
  for (let a of augments) {
    if (Object.keys(baseAugments).includes(a)) {
      let augmentInfo = baseAugments[a];

      if (augmentInfo.overwriteDeliveryType != undefined && augmentInfo.overwriteDeliveryType[intendedResult.deliveryType] != undefined) {
        intendedResult.deliveryType = augmentInfo.overwriteDeliveryType[intendedResult.deliveryType];
      }
      
      if (augmentInfo.overwriteEffectType != undefined && augmentInfo.overwriteEffectType[intendedResult.effectType] != undefined) {
        console.warn(intendedResult.effectType + " -> " + augmentInfo.overwriteEffectType[intendedResult.effectType]);
        intendedResult.effectType = augmentInfo.overwriteEffectType[intendedResult.effectType];
      }
    } else {
      invalidElement = true;
      break;
    }
  }

  // Invalid item was brewed into potion so turn it into thick potion
  if (invalidElement) {
    cauldron.setPotion(Potions.resolve("minecraft:thick", intendedResult.deliveryType));
    doSmokeParticles(block, "minecraft:thick");
    return;
  }
  
  // Turn cauldron water into potion
  cauldron.setPotion(Potions.resolve(intendedResult.effectType, intendedResult.deliveryType));
  doSmokeParticles(block, intendedResult.effectType);
}

system.beforeEvents.startup.subscribe(i => {
  // Mundane Alchemy
  // Done by using natural ash on a cauldron.
  // Checks the water level, heat source and item inside the cauldron. It must be one type of item in the cauldron.
  i.itemComponentRegistry.registerCustomComponent("glamoury:trigger_mundane_alchemy", {
    onUseOn: event => {
      const item = event.itemStack;
      const player = event.source;
      const slot = player.selectedSlotIndex;
      const block = event.block;

      // If not cauldron, don't bother finishing this trail of code.
      if (block.typeId != "minecraft:cauldron") {
        return;
      }
      
      // Cauldron Information 
      let cauldronData = block.getComponent("minecraft:fluid_container");
      // Cauldron has water?
      if (Math.floor(cauldronData.fillLevel/2) < 1) {
        player.sendMessage("§c[!]§r There is not enough water in the Cauldron.");
        return;
      }
      // Is it ACTUALLY Water?
      if (cauldronData.getFluidType() != "Water") {
        player.sendMessage("§c[!]§r Only Water can be used for Mundane Alchemy.");
        return;
      }
      // Is it heated properly?
      if (!checkHeat(block)) {
        player.sendMessage("§c[!]§r There's no heat under the cauldron.");
        return;
      }
      
      // Get Items in Cauldron
      let itemsInCauldron = block.dimension.getEntitiesAtBlockLocation(block.location).filter(e => e.getComponent("minecraft:item"));
      if (itemsInCauldron.length == 0) {
        return;
      }
      // Array to store used itemstacks
      let itemsToRemove = [];
      // Item that is being brewed
      let brewedItem = null;
      // Array to store item augments already processed and used
      let itemAugmentsFound = [];
      // If more than 5 items, exit from the code
      if (itemsInCauldron.length > 5) {
        return;
      }

      // Process the first valid ingredient
      for (let i = 0; i < itemsInCauldron.length; i++) {
        if (brewedItem == null && mundaneAlchemyRecipes[itemsInCauldron[i].getComponent("minecraft:item").itemStack.typeId] != undefined) {
          // This is the reagent that will be affected
          brewedItem = itemsInCauldron[i].getComponent("minecraft:item").itemStack.typeId;
          // This item will be removed at the right time
          itemsToRemove.push(itemsInCauldron[i]);
          // Reset loop, wherever it is
          i = 0;
          continue;
        }

        if (brewedItem != null && brewedItem != itemsInCauldron[i].getComponent("minecraft:item").itemStack.typeId) {
          if (!itemAugmentsFound.includes(itemsInCauldron[i].getComponent("minecraft:item").itemStack.typeId)) {
            itemAugmentsFound.push(itemsInCauldron[i].getComponent("minecraft:item").itemStack.typeId);
            itemsToRemove.push(itemsInCauldron[i]);
          }
        }
      }

      if (!brewedItem) {
        itemsToRemove.push(itemsInCauldron[0]);
      }
      // Eat items used
      for (let removed of itemsToRemove) {
        let reagentPos = removed.getAABB().center;
        let removedItem = removed.getComponent("minecraft:item").itemStack;
        removed.remove();
        if (removedItem.amount > 1) {
          removedItem.amount = removedItem.amount - 1;
          block.dimension.spawnItem(removedItem, reagentPos);
        }
      }

      // Eat natural ash;
      if (slot === player.selectedSlotIndex) {
        // Decrement item stack if player is not in Creative Mode;
        // * May need a function.
        if (player.getGameMode() != "Creative") {
          if (item.amount > 1) {
            item.amount = item.amount - 1;
            player.getComponent("minecraft:inventory").container.setItem(slot, item);
          } else {
            player.getComponent("minecraft:inventory").container.setItem(slot, undefined);
          }
        }

        // Play some kind of appropriate sound. In this case, sand.
        block.dimension.playSound("dig.sand", block.center(), {
          pitch: 1.3
        });
      }

      generateMundaneAlchemyResult(block, cauldronData, brewedItem, itemAugmentsFound);
    }
  })
})