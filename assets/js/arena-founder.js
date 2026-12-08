/* OmniCode founder badge (z214)
 * Public: every visitor can see it on leaderboards, club rosters and profiles.
 * Matched on the immutable login name only, never on nickname.
 */
(function () {
  'use strict';
  var NAME = 'zzy';
  var TITLE = 'FOUNDER OF OMNICODE';

  function isFounder(user) {
    if (!user) return false;
    return String(user.username || '').trim().toLowerCase() === NAME;
  }

  function chip(user, extraClass) {
    if (!isFounder(user)) return '';
    return '<span class="founder-badge' + (extraClass ? ' ' + extraClass : '') + '" title="' + TITLE + ' · OmniCode 创始人">'
      + '<i aria-hidden="true">◆</i>' + TITLE + '</span>';
  }

  window.ArenaFounder = { name: NAME, title: TITLE, isFounder: isFounder, chip: chip };
})();
