import { world, system } from "@minecraft/server";
import { ActionFormData, ActionFormResponse, CustomForm, ObservableBoolean, ObservableString, ObservableNumber } from "@minecraft/server-ui";
import { bookOfMirrors } from "./book_scripts/bookOfMirrors.js";

// Script that runs and creates the branching logic of my guides
// The Book of Mirrors saves the page it is closed on to the book itself.
// Readers that aren't qualified to read a page will be told they can't read that entry.
// The Book of Mirrors looks for tags on the reader to determine what they see when they open the book.
function openBookOfMirrorsPage(page, reader) {
  let entry = bookOfMirrors[page];
  if (!entry) {
    return console.warn("No such entry exists!");
  }

  // Checks if the tag defined as necessary for this entry exists on the reader.
  // If not, open the intro page.
  if (entry.actionTag && !reader.hasTag(entry.actionTag)) {
    entry = bookOfMirrors["preface"];
  }

  // A ScriptUI page
  if (entry.pageType == "sui") {
    const lexicon = new ActionFormData();
    let title = entry.title;
    let body = "";
  
    // Entry bodies are an array of lines.
    // This concatonates them into a single string.
    for (let line of entry.lines) {
      if (body == "") {
        body = body.concat(`${line}`);
      } else {
        body = body.concat(`\n${line}`);
      }
    }
  
    lexicon.title(title);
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
        validButtons.push({
          "name": "§8Hidden Entry",
          "icon": "textures/ui/how_to_play_button_default_light.png",
          "toPage": "hidden_secret"
        });
      }
    }
  
    for (let btn of validButtons) {
      let hasIcon = ![undefined, ""].includes(btn.icon);
      lexicon.button(btn.name, hasIcon ? btn.icon : null);
    }
  
    lexicon.show(reader).then(display => {
      if (display.canceled) {
        if (page != "hidden_secret") {
          reader.setDynamicProperty("glmr:book_of_mirrors_entry", page);
        }
        return;
      }
      if (display.selection != undefined) {
        if (page != "hidden_secret") {
          reader.setDynamicProperty("glmr:book_of_mirrors_entry", page);
        }
        
        if (validButtons[display.selection].toPage == undefined) {
          return;
        }
  
        return openBookOfMirrorsPage(validButtons[display.selection].toPage, reader);
      }
    });
  }

  // A DDUI page
  if (entry.pageType == "ddui") {
    return;
  }
}

world.afterEvents.itemUse.subscribe(e => {
  const item = e.itemStack;
  const player = e.source;

  if (item.typeId == "minecraft:book" && item.amount == 1) {
    let key = player.getDynamicProperty("glmr:book_of_mirrors_entry");

    if (!key) {
      key = "preface"
    }
    openBookOfMirrorsPage(key, player);
  }
});