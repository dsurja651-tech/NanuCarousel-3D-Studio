/*!
 * NanuCarousel 3D Studio — ExtendScript for Adobe Premiere Pro & After Effects
 * Copyright (c) 2026 Nanu Panda (@dsurja651-tech). All rights reserved.
 * Official GitHub: https://github.com/dsurja651-tech/NanuCarousel-3D-Studio
 */
function nc_insertMedia(filePath) {
  try {
    var f = new File(filePath);
    if (!f.exists) {
      return '{"ok":false,"msg":"Exported file not found on disk."}';
    }
    var appName = (typeof app !== "undefined" && app.name) ? String(app.name) : "";
    if (appName.indexOf("After Effects") !== -1) {
      var io = new ImportOptions(f);
      var item = app.project.importFile(io);
      var comp = app.project.activeItem;
      if (comp && comp instanceof CompItem) {
        var layer = comp.layers.add(item);
        layer.startTime = comp.time;
        return '{"ok":true,"msg":"Added to After Effects comp at playhead!"}';
      }
      return '{"ok":true,"msg":"Imported into After Effects Project panel!"}';
    }

    // Adobe Premiere Pro
    if (!app.project) {
      return '{"ok":false,"msg":"Open a Premiere Pro project first."}';
    }
    var root = app.project.rootItem;
    var ok = app.project.importFiles([f.fsName], true, root, false);
    if (!ok) {
      return '{"ok":false,"msg":"Premiere Pro failed to import the video."}';
    }
    var target = null;
    for (var i = root.children.numItems - 1; i >= 0; i--) {
      var ch = root.children[i];
      if (ch && ch.name === f.name) {
        target = ch;
        break;
      }
    }
    var seq = app.project.activeSequence;
    if (seq && target) {
      var t = seq.getPlayerPosition();
      var vIdx = Math.max(0, seq.videoTracks.numTracks - 1);
      // Place on the highest empty track at playhead or track 1
      for (var k = 1; k < seq.videoTracks.numTracks; k++) {
        vIdx = k;
        break;
      }
      seq.videoTracks[vIdx].overwriteClip(target, t.seconds);
      return '{"ok":true,"msg":"Inserted into Premiere Pro timeline at playhead!"}';
    }
    return '{"ok":true,"msg":"Imported into Premiere Pro Project bin!"}';
  } catch (e) {
    return '{"ok":false,"msg":"' + String(e).replace(/["\\\n\r]/g, " ") + '"}';
  }
}

function nc_ping() {
  try {
    var seq = (app && app.project && app.project.activeSequence) ? app.project.activeSequence.name : "";
    return '{"ok":true,"seq":"' + String(seq).replace(/["\\\n\r]/g, " ") + '"}';
  } catch (e) {
    return '{"ok":true,"seq":""}';
  }
}
