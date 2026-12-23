/* Queue for Vercel Web Analytics, loaded just before its script.
   The query string is dropped because a demo link can carry the visitor's
   business name. The demo slug is kept as a path, so the Pages list shows which
   demos lead people to the contact form. */
(function () {
  "use strict";
  window.va = window.va || function () {
    (window.vaq = window.vaq || []).push(arguments);
  };
  window.va("beforeSend", function (event) {
    var url = new URL(event.url);
    var demo = url.searchParams.get("demo");
    if (url.pathname === "/contact" && demo && /^[a-z0-9-]{1,40}$/.test(demo)) {
      url.pathname = "/contact/from-demo/" + demo;
    }
    url.search = "";
    url.hash = "";
    return Object.assign({}, event, { url: url.toString() });
  });
})();
