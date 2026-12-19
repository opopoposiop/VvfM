// この図はページ内の練習用です。スライダーとチェック欄は自由に試せます。
// アプリやファイルには接続せず、目の閉じ具合だけをここで計算します。
(() => {
  const frame = document.querySelector("#frame");
  const hold = document.querySelector("#hold");
  const playhead = document.querySelector("#playhead");

  // Codex用覚書　30f は横位置 60、1コマは 60、強さ 0〜1 は縦位置 156〜36 です。
  // この数値だけを変えると本文と図がずれるので、変更時は両方を確認してください。
  function showFrame() {
    const current = frame.valueAsNumber;
    const longer = hold.checked;
    const opening = longer ? 36 : 33;
    const amount = current < 33 ? (current - 30) / 3 : Math.min(1, Math.max(0, 1 - (current - opening) / 4));

    document.querySelector("#blink-line").setAttribute("d", longer
      ? "M60 156L240 36H420L660 156" : "M60 156L240 36L480 156H660");
    document.querySelector("#hold-key").setAttribute("visibility", longer ? "visible" : "hidden");
    document.querySelector("#open-key").setAttribute("x", longer ? 660 : 480);
    const label = document.querySelector("#third-label");
    label.setAttribute("x", longer ? 420 : 480);
    label.textContent = longer ? "36f" : "37f";
    document.querySelector("#blink-description").textContent = longer
      ? "30f で目を開き、33f から 36f まで閉じ、40f で開きます。菱形は登録したキーです。"
      : "30f で目を開き、33f で閉じ、37f で開きます。菱形は登録したキーです。";

    playhead.setAttribute("transform", `translate(${60 + (current - 30) * 60} 0)`);
    document.querySelector("#weight").setAttribute("cy", 156 - amount * 120);
    const state = amount === 0 ? "目を開いた状態" : amount === 1 ? "目を閉じた状態"
      : current < 33 ? "閉じる途中" : "開く途中";
    document.querySelector("#readout").textContent = `${current}f　値 ${amount.toFixed(2)}　${state}`;
  }

  frame.addEventListener("input", showFrame);
  hold.addEventListener("change", showFrame);
  showFrame();
  playhead.setAttribute("visibility", "visible");
  document.querySelector(".blink-controls").hidden = false;
})();
