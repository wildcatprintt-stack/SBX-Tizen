/* Samsung part of the launcher page (SBX_TIZEN_20261226): the keys of the remote and the service with the engine. ES5. */
(function () {
  "use strict";
  var t = window.tizen, i, keys = ["MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaFastForward", "MediaRewind", "ChannelUp", "ChannelDown"];
  if (!t) return;
  for (i = 0; i < keys.length; i++) try { t.tvinputdevice.registerKey(keys[i]); } catch (e) {}
  try { // in TizenBrew this service does not exist: TizenBrew starts the engine itself
    t.application.launchAppControl(new t.ApplicationControl("http://tizen.org/appcontrol/operation/service"), t.application.getCurrentApplication().appInfo.packageId + ".SbxEngine", function () {}, function () {});
  } catch (e2) {}
})();
