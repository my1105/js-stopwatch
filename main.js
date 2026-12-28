$(function () {
  let timer = null;
  let hour = 0;
  let minute = 0;
  let second = 0;
  let milli = 0;

  function show() {
    $("#time").text(hour + " : " + minute + " : " + second + " : " + milli);
  }

  $("#start").click(function () {
    if (timer) return;
    timer = setInterval(function () {
      milli += 10;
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
      show();
    }, 10);
    $("#start").prop("disabled", true);
    $("#stop").prop("disabled", false);
    $("#reset").prop("disabled", true);
  });

  $("#stop").click(function () {
    clearInterval(timer);
    timer = null;
    $("#start").prop("disabled", false);
    $("#stop").prop("disabled", true);
    $("#reset").prop("disabled", false);
  });

  $("#reset").click(function () {
    hour = minute = second = milli = 0;
    show();
    $("#start").prop("disabled", false);
    $("#stop").prop("disabled", true);
    $("#reset").prop("disabled", true);
  });
});