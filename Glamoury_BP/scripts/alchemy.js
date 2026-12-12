import { world, Potions, MolangVariableMap, system, ItemStack } from "@minecraft/server";
import { mundaneAlchemyRecipes } from "./data_scripts/mundaneAlchemyRecipes.js";

function generateMundaneAlchemyResult(block, cauldron, itemType, augments) {
  // Check if ingredient exists in pool; if not, thick Potion
  if (itemType == null) {
    cauldron.setPotion(Potions.resolve("minecraft:thick", "Consume"));
    return;
  }
  let ingredientRecipe = mundaneAlchemyRecipes[itemType];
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
    return;
  }
  
  // Turn cauldron water into potion
  cauldron.setPotion(Potions.resolve(intendedResult.effectType, intendedResult.deliveryType));
}

system.beforeEvents.startup.subscribe(i => {
  // Mundane Alchemy
  // Done by using natural ash on a cauldron.
  // Checks the water level, heat source and item inside the cauldron. It must be one type of item in the cauldron.
  i.itemComponentRegistry.registerCustomComponent("glamoury:trigger_mundane_alchemy", {
    onUseOn: event => {
      const item = event.itemStack;
      const player = event.source;
      const block = event.block;

      // If not cauldron, don't bother finishing this trail of code.
      if (block.typeId != "minecraft:cauldron") {
        return;
      }

      if (player.isSneaking) {
        console.warn("ALL DELIVERY TYPES")
        for (let pD of Potions.getAllDeliveryTypes()) {
          console.warn(pD.id);
        }
        console.warn("")
        console.warn("ALL POTION EFFECT TYPES")
        for (let pE of Potions.getAllEffectTypes()) {
          console.warn(pE.id);
        }
        return;
      }
      
      // Cauldron Information 
      let cauldronData = block.getComponent("minecraft:fluid_container");
      // Cauldron has water?
      if (Math.floor(cauldronData.fillLevel/2) < 1) {
        console.warn("Not enough water!");
        return;
      }
      // Is it ACTUALLY Water?
      if (cauldronData.getFluidType() != "Water") {
        console.warn("It's not filled with Water!");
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
        console.warn("Too many things in Cauldron");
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

      generateMundaneAlchemyResult(block, cauldronData, brewedItem, itemAugmentsFound);
    }
  })
})