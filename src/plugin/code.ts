figma.showUI(__html__, { width: 486, height: 680, themeColors: true });

let currentNotification: NotificationHandler | null = null;

async function loadCollections() {
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const data = collections.map(c => ({ id: c.id, name: c.name }));
  figma.ui.postMessage({ type: 'load-collections', payload: data });
}


function hexToRgl(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return { r, g, b, a: 1 };
}

async function createVariables(payload: any) {
  const { collectionName, colorName, scales } = payload;
  
  // 1. Find or create collection
  let collection = (await figma.variables.getLocalVariableCollectionsAsync())
    .find(c => c.name === collectionName);
    
  if (!collection) {
    collection = figma.variables.createVariableCollection(collectionName);
    // Rename default mode to "Light" ? Or keep as is.
    // collection.renameMode(collection.modes[0].modeId, "Value");
  }

  const modeId = collection.modes[0].modeId;

  // 2. Create/Update variables
  for (const scale of scales) {
    const suffix = scale.isBase ? ' •' : '';
    const varName = `${colorName}/${scale.name}${suffix}`;
    let variable = (await figma.variables.getLocalVariablesAsync())
      .find(v => v.variableCollectionId === collection!.id && v.name === varName);

    if (!variable) {
      variable = figma.variables.createVariable(varName, collection, 'COLOR');
    }

    const color = hexToRgl(scale.hex);
    variable.setValueForMode(modeId, color);
  }

  figma.notify(`Created/Updated ${scales.length} variables in "${collectionName}"`);
}

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'get-collections') {
    await loadCollections();
  } else if (msg.type === 'create-variables') {
    await createVariables(msg.payload);
    await loadCollections(); // Refresh collections in case we created a new one
  } else if (msg.type === 'notify') {
    if (currentNotification) {
      currentNotification.cancel();
    }
    currentNotification = figma.notify(msg.message, msg.options);
  } else if (msg.type === 'cancel-notify') {
    if (currentNotification) {
      currentNotification.cancel();
      currentNotification = null;
    }
  }
};
