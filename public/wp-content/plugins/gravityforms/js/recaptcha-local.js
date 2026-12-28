/*
 * Local reCAPTCHA stand-in for the 101 Social mirror demo.
 *
 * The captured Gravity Forms markup asks Google for reCAPTCHA v2 with the
 * production site key. That key is bound to 101social.com, so on
 * localhost Google renders an "invalid domain" error card and logs console
 * errors. This tiny local shim implements the same explicit-render API that
 * Gravity Forms calls and draws the reference's "protected by reCAPTCHA"
 * badge from a local image. It never contacts Google and never issues a token,
 * so the demo forms cannot submit anywhere.
 */
(function () {
  if (window.grecaptcha && window.grecaptcha.__hireInfluenceLocalMock) {
    return;
  }

  var widgets = [];
  var BADGE_IMAGE = "/wp-content/plugins/gravityforms/images/recaptcha-badge.png";
  var COLLAPSED_RIGHT = "-186px";
  var EXPANDED_RIGHT = "0px";

  function createBadge(mount) {
    var badge = document.createElement("div");
    badge.className = "grecaptcha-badge";
    badge.setAttribute("data-style", "bottomright");
    badge.style.cssText =
      "width: 256px; height: 60px; display: block; transition: right 0.3s; " +
      "position: fixed; bottom: 14px; right: " + COLLAPSED_RIGHT + "; " +
      "box-shadow: gray 0px 0px 5px; border-radius: 2px; overflow: hidden;";

    var logo = document.createElement("div");
    logo.className = "grecaptcha-logo";

    var image = document.createElement("img");
    image.src = BADGE_IMAGE;
    image.alt = "protected by reCAPTCHA";
    image.width = 256;
    image.height = 60;
    image.draggable = false;
    image.style.cssText = "display: block; width: 256px; height: 60px; border: 0;";

    logo.appendChild(image);
    badge.appendChild(logo);

    // Match Google's invisible badge: only the left edge peeks in by default
    // and hovering expands the full badge.
    badge.addEventListener("mouseenter", function () {
      badge.style.right = EXPANDED_RIGHT;
    });
    badge.addEventListener("mouseleave", function () {
      badge.style.right = COLLAPSED_RIGHT;
    });

    (mount || document.body).appendChild(badge);
    return badge;
  }

  window.grecaptcha = {
    __hireInfluenceLocalMock: true,
    ready: function (callback) {
      if (typeof callback === "function") {
        window.setTimeout(callback, 0);
      }
    },
    render: function (container, parameters) {
      var element =
        typeof container === "string" ? document.getElementById(container) : container;
      var id = widgets.length;
      var form = element && element.closest ? element.closest("form") : null;

      if (form && !form.querySelector('textarea[name="g-recaptcha-response"]')) {
        var response = document.createElement("textarea");
        response.name = "g-recaptcha-response";
        response.className = "g-recaptcha-response";
        response.style.display = "none";
        form.appendChild(response);
      }

      widgets.push({
        id: id,
        element: element,
        callback: parameters && typeof parameters.callback === "function" ? parameters.callback : null,
        badge: createBadge(element),
      });

      return id;
    },
    execute: function () {
      // Intentionally no-op: the demo has no backend and must not submit forms.
    },
    reset: function () {},
    getResponse: function () {
      return "";
    },
  };
})();
