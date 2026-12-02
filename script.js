$(function () {
  // Highlight the current page in the navigation
  var page = location.pathname.split("/").pop().replace(".html", "") || "index";
  $('nav a[data-p="' + (page || "index") + '"]').addClass("on");

  // Dark mode toggle, remembered between pages
  if (localStorage.getItem("dark") === "1") $("body").addClass("dark");
  $("#theme").on("click", function () {
    $("body").toggleClass("dark");
    localStorage.setItem("dark", $("body").hasClass("dark") ? "1" : "0");
  });

  // Typing effect for the home page headline
  var $t = $("#typed");
  if ($t.length) {
    var txt = $t.data("text"), i = 0;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { $t.text(txt); }
    else { var id = setInterval(function () { $t.text(txt.slice(0, ++i)); if (i >= txt.length) clearInterval(id); }, 50); }
  }

  // Animate skill bars on the resume page
  setTimeout(function () {
    $(".skill i").each(function () { this.style.setProperty("--w", $(this).data("v") + "%"); });
  }, 200);

  // Print / save as PDF
  $("#print").on("click", function () { window.print(); });
});
