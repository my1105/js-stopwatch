/* global $ */

$(function () {
  let timer = null;
  let hour = 0;
  let minute = 0;
  let second = 0;
  let milli = 0;

  function updateTime() {
    milli += 1; 

    if (milli >= 10) {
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

    $("#time").text(`${hour} : ${minute} : ${second} : ${milli}`);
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
    $("#time").text("0 : 0 : 0 : 0");

    $(this).prop("disabled", true);
  });
});
