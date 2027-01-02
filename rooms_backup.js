// The rooms backup folder the admin picked on this computer (Chrome and Edge). Used by lib/features/rooms/data/backup_folder_web.dart.
window.roomsBackup = (() => {
  const mode = { mode: 'readwrite' };
  const store = (how, run) => new Promise((ok, no) => {
    const open = indexedDB.open('rooms-backup', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('kv');
    open.onerror = () => no(open.error);
    open.onsuccess = () => {
      const tx = open.result.transaction('kv', how);
      const req = run(tx.objectStore('kv'));
      tx.oncomplete = () => { open.result.close(); ok(req.result); };
      tx.onerror = () => no(tx.error);
    };
  });
  const folder = () => store('readonly', (s) => s.get('folder'));
  return {
    supported: () => 'showDirectoryPicker' in window,
    // The folder's name, or '' when the person closed the window without choosing.
    async pick() {
      try {
        const dir = await window.showDirectoryPicker({ id: 'rooms-backup', ...mode });
        await store('readwrite', (s) => s.put(dir, 'folder'));
        return dir.name;
      } catch (e) {
        if (e.name === 'AbortError') return '';
        throw e;
      }
    },
    // Must follow a tap: the browser may ask.
    async allow() {
      const dir = await folder();
      return !!dir && (await dir.requestPermission(mode)) === 'granted';
    },
    // 'ok', 'permission' (the browser wants to be asked again) or 'missing' (the folder is gone).
    async write(name, text) {
      const dir = await folder();
      if (!dir) return 'missing';
      if ((await dir.queryPermission(mode)) !== 'granted') return 'permission';
      try {
        const out = await (await dir.getFileHandle(name, { create: true })).createWritable();
        await out.write(text);
        await out.close();
        return 'ok';
      } catch (e) {
        if (e.name === 'NotFoundError') return 'missing';
        if (e.name === 'NotAllowedError') return 'permission';
        throw e;
      }
    },
  };
})();
