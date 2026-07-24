// Rozgrupowuje KAŻDĄ grupę kart natychmiast po jej powstaniu.
async function ungroupGroup(groupId) {
  if (groupId === chrome.tabGroups.TAB_GROUP_ID_NONE) return;
  try {
    const tabs = await chrome.tabs.query({ groupId });
    if (tabs.length) await chrome.tabs.ungroup(tabs.map((t) => t.id));
  } catch {
    // grupa zniknęła w międzyczasie — ignorujemy
  }
}

chrome.tabGroups.onCreated.addListener((group) => ungroupGroup(group.id));
chrome.tabGroups.onUpdated.addListener((group) => ungroupGroup(group.id));

// Karta dołożona do istniejącej grupy.
chrome.tabs.onUpdated.addListener((_tabId, changeInfo) => {
  if (changeInfo.groupId !== undefined) ungroupGroup(changeInfo.groupId);
});

async function sweep() {
  const groups = await chrome.tabGroups.query({});
  for (const g of groups) await ungroupGroup(g.id);
}

chrome.runtime.onStartup.addListener(sweep);
chrome.runtime.onInstalled.addListener(sweep);
