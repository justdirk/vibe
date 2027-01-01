/* dirk.it: visitor statistics are off.
   The database they went to has been paused since November 2026, and the old version stored a
   permanent id in every visitor's browser without asking. This file only removes that id.
   If statistics come back: count page views without storing anything on the device, and update /privacy/. */
(function () { try { localStorage.removeItem('_did'); } catch (e) {} })();
