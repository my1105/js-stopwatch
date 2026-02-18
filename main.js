/* global $ */

$(function () {
  let timer = null;
  let hour = 0;
  let minute = 0;
  let second = 0;
  let milli = 0;

  function updateTime() {
    milli += 100;

    if (milli >= 1000) {
      milli = 0;
      second++;
    }
    if (second >= 60) {
      second = 0;
      minute++;
    }
    if (minute >= 60) {
      minute = 0;
      hour++;
    }

    $("#time").text(
      `${String(hour).padStart(2, "0")} : ` +
      `${String(minute).padStart(2, "0")} : ` +
      `${String(second).padStart(2, "0")} : ` +
      `${String(milli).padStart(3, "0")}`
    );
  }

  $("#start").on("click", function () {
    if (timer !== null) return;

    timer = setInterval(updateTime, 100);
    $(this).prop("disabled", true);
    $("#stop").prop("disabled", false);
    $("#reset").prop("disabled", true);
  });

  $("#stop").on("click", function () {
    clearInterval(timer);
    timer = null;

    $("#start").prop("disabled", false);
    $(this).prop("disabled", true);
    $("#reset").prop("disabled", false);
  });

  $("#reset").on("click", function () {
    hour = minute = second = milli = 0;
    $("#time").text("00 : 00 : 00 : 000");

    $(this).prop("disabled", true);
  });
});
