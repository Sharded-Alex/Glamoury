import { world, system, Player } from "@minecraft/server";
import { ActionFormData, ActionFormResponse, CustomForm, ObservableBoolean, ObservableString, ObservableNumber } from "@minecraft/server-ui";
import { bookOfMirrors, progressionItemHeld, progressionPickups } from "./book_scripts/bookOfMirrors.js";

// Script that runs and creates the branching logic of my guides
// The Book of Mirrors saves the page it is closed on to the book itself.
// Readers that aren't qualified to read a page will be told they can't read that entry but may qualify for a hint.
// The Book of Mirrors looks for tags on the reader to determine what they see when they open the book.
function openBookOfMirrorsPage(page, reader) {
  let entry = bookOfMirrors[page];
  let isHint = false;
  if (!entry) {
    return console.warn("No such entry exists!");
  }

  // Checks if the tag defined as necessary for this entry exists on the reader.
  // If not, open the intro page.
  if (entry.entryTag != undefined) {
    if (!reader.hasTag(entry.entryTag)) {
      if (reader.hasTag(entry.hintTag)) {
        isHint = true;
      }
    }
  }

  // A ScriptUI page
  const lexicon = new ActionFormData();
  let title = entry.title;
  let body = "";
  let typeChosen = "lines";
  if (isHint) {
    typeChosen = "hint"
  }

  // Entry bodies are an array of lines.
  // This concatonates them into a single string.
  for (let line of entry[typeChosen]) {
    if (body == "") {
      body = body.concat(`${line}`);
    } else {
      body = body.concat(`\n${line}`);
    }
  }

  lexicon.title(title);
  if (isHint) {
    lexicon.title("Curious Notes");
  }
  lexicon.body(body);

  let buttons = entry.buttons;
  let validButtons = [];
  for (let button of buttons) {
    if (!button.unlockTag) {
      validButtons.push(button);
      continue;
    }
    
    if (reader.hasTag(button.unlockTag)) {
      validButtons.push(button);
    } else {
      if (!button.hintButtonTag || (button.hintButtonTag && !reader.hasTag(button.hintButtonTag))) {
        validButtons.push({
          "name": "§8Hidden Entry",
          "icon": "textures/ui/icon_lock.png",
          "toPage": "hidden_secret"
        });
      } else {
        let newButton = JSON.parse(JSON.stringify(button));
        newButton.name = "Curious Notes";
        newButton.icon = "textures/ui/icon_sign.png";
        validButtons.push(newButton);
      }
    }
  }

  for (let btn of validButtons) {
    let hasIcon = ![undefined, ""].includes(btn.icon);
    lexicon.button(btn.name, hasIcon ? btn.icon : null);
  }

  lexicon.show(reader).then(display => {
    if (display.canceled) {
      if (page != "hidden_secret" && !isHint) {
        reader.setDynamicProperty("glmr:book_of_mirrors_entry", page);
      }
      return;
    }
    if (display.selection != undefined) {
      if (validButtons[display.selection].toPage == undefined) {
        if (reader.getDynamicProperty("glmr:book_of_mirrors_entry")) {
          return openBookOfMirrorsPage(reader.getDynamicProperty("glmr:book_of_mirrors_entry"), reader);
        }
        return;
      }
      if (page != "hidden_secret" && !isHint) {
        reader.setDynamicProperty("glmr:book_of_mirrors_entry", page);
      }
      return openBookOfMirrorsPage(validButtons[display.selection].toPage, reader);
    }
  });
}

// Opens the Book of Mirrors. This really doesn't need to be a custom component.
world.afterEvents.itemUse.subscribe(e => {
  const item = e.itemStack;
  const player = e.source;

  if (item.typeId == "minecraft:book" && item.amount == 1) {
    let key = player.getDynamicProperty("glmr:book_of_mirrors_entry");

    if (!key || player.isSneaking) {
      key = "preface"
    }
    openBookOfMirrorsPage(key, player);
  }
});

// Unlocking different entries largely relies on things the witch picks up, crafts or by finishing magical processes. If done properly, progression shouldn't be too much of an issue.
world.afterEvents.entityItemPickup.subscribe(e => {
  let player = e.entity;
  let items = e.items;

  console.warn(JSON.stringify(items));
  // Genuinely don't need anyone picking up things right now constantly active at present, and not anything besides players. Later, there may be hexed items later.
  if (player.isValid && !player instanceof Player) {
    return;
  }

  let achieved = false;
  for (let n = 0; n < items.length; n++) {
    let item = items[n];
    const progressUnlockData = progressionPickups[item.typeId];
    if (!progressUnlockData) {
      return;
    }

    if (progressUnlockData.required) {
      let valid = true;
      for (let tag of progressUnlockData.required) {
        if (!player.hasTag(tag)) {
          valid = false;
          break;
        }
      }
      if (!valid) {
        return;
      }
    }

    if (!player.hasTag(progressUnlockData.tag)) {
      player.addTag(progressUnlockData.tag);
      if (!achieved) {
        achieved = true;
      }
  
      player.playSound("random.levelup");
      for (let unlock of progressUnlockData.unlocks) {
        player.sendMessage(`§a[#]§r You've uncovered the entry, §d${unlock}§r!`);
      }
    }
  }

  if (achieved) {
    player.sendMessage("You may want to check the §dBook of Mirrors§r.");
  }
})

world.afterEvents.playerInventoryItemChange.subscribe(e => {
  let player = e.player;
  let item = e.itemStack;

  console.warn("changed item");
  if (item == undefined) {
    return;
  }
  const progressUnlockData = progressionItemHeld[item.typeId];
  if (!progressUnlockData) {
    return;
  }

  if (progressUnlockData.required) {
    let valid = true;
    for (let tag of progressUnlockData.required) {
      if (!player.hasTag(tag)) {
        valid = false;
        break;
      }
    }
    if (!valid) {
      return;
    }
  }

  if (!player.hasTag(progressUnlockData.tag)) {
    player.addTag(progressUnlockData.tag);

    player.playSound("random.levelup");
    for (let unlock of progressUnlockData.unlocks) {
      player.sendMessage(`§a[#]§r You've uncovered the entry, §d${unlock}§r!`);
    }
    player.sendMessage("You may want to check the §dBook of Mirrors§r.");
  }

})

world.afterEvents.playerHotbarSelectedSlotChange.subscribe(e => {
  let player = e.player;
  let item = e.itemStack;

  console.warn("changed item");
  if (item == undefined) {
    return;
  }
  const progressUnlockData = progressionItemHeld[item.typeId];
  if (!progressUnlockData) {
    return;
  }

  if (progressUnlockData.required) {
    let valid = true;
    for (let tag of progressUnlockData.required) {
      if (!player.hasTag(tag)) {
        valid = false;
        break;
      }
    }
    if (!valid) {
      return;
    }
  }

  if (!player.hasTag(progressUnlockData.tag)) {
    player.addTag(progressUnlockData.tag);

    player.playSound("random.levelup");
    for (let unlock of progressUnlockData.unlocks) {
      player.sendMessage(`§a[#]§r You've uncovered the entry, §d${unlock}§r!`);
    }
    player.sendMessage("You may want to check the §dBook of Mirrors§r.");
  }

})
