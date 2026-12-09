import { world, Entity, MolangVariableMap, system, ItemStack, BlockPermutation, EntitySkinIdComponent, DimensionTypes } from "@minecraft/server";


system.beforeEvents.startup.subscribe(i => {
  // Mundane Alchemy
  // Done by using natural ash on a cauldron.
  // Checks the water level, heat source and item inside the cauldron. It must be one type of item in the cauldron.
  i.itemComponentRegistry.registerCustomComponent("glamoury:trigger_mundane_alchemy", {
    onUseOn: event => {
      const item = e.itemStack;
      const player = e.source;
      const block = e.block;

      // If not cauldron, don't bother finishing this trail of code.
      if (block.typeId != "minecraft:cauldron") {
        return;
      }

      // Cauldron Information 
      let cauldronData = block.getComponent("minecraft:fluid_container");
      // Cauldron has water?
      if (Math.floor(cauldronData.fillLevel/2) > 0) {
        console.warn("Not enough water!");
        return;
      }
      
      // Get Item in Cauldron
      let reagentItem = block.dimension.getEntitiesAtBlockLocation(block.location)[0];
      let isItem = false;

      if (reagentItem != undefined && reagentItem.getComponent("minecraft:item")) {
        isItem = reagentItem.getComponent("minecraft:item").itemStack;
      }

      if (isItem != false) {
        // Remove original and replace it with new item;
        reagentItem.remove();
        if (isItem.amount > 1) {
          isItem.amount = isItem.amount - 1;
          block.dimension.spawnItem(isItem, block.center());
        }
        console.warn("item nom nommed")
      } else {
        return;
      }

      console.warn(`Item in Cauldron: ${isItem.typeId}`);
      
    }
  })
})