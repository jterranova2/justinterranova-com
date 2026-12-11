/* Owner view: shared sign-in. Everything is fetched after sign-in and refused by the database to anyone else. */
(function () {
  'use strict';
  var SB = 'https://bbrznvcfsrkdcppsphfi.supabase.co', KEY = 'sb_publishable_VcvK39pFfjGDswffVIMQEw_xuq4jHgh', FLAG = 'jt-cr';
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var sb = window.supabase.createClient(SB, KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce', storageKey: 'jt-creator-auth' }
  });
  // Resolves 'admin', 'none' (no session) or 'other' (signed in, not the admin).
  var state = sb.auth.getSession().then(function (r) {
    var s = r.data && r.data.session;
    if (!s) { lsSet(FLAG, null); return 'none'; }
    return sb.rpc('am_i_admin').then(function (a) {
      if (a.data !== true) { lsSet(FLAG, null); return sb.auth.signOut().then(function () { return 'other'; }); }
      lsSet(FLAG, '1'); lsSet('lm-count', 'off');
      var vid = lsGet('lm-vid');
      if (vid && /^[a-z0-9]{12,32}$/.test(vid)) sb.from('jt_own_vids').upsert({ vid: vid, label: 'Signed-in browser' }, { onConflict: 'vid', ignoreDuplicates: true }).then(function () {});
      return 'admin';
    });
  }, function () { return 'none'; });
  function signIn(back) { return sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: back || location.href.split('#')[0] } }); }
  function signOut() { lsSet(FLAG, null); return sb.auth.signOut(); }
  window.JTC = { sb: sb, esc: esc, state: state, signIn: signIn, signOut: signOut, lsSet: lsSet };
})();
