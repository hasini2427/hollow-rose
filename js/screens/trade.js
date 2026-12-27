// trade.js
// A practice market with pretend coins and random prices.
// The player can buy, sell or wait, one day at a time.

import { playHeartbeat, playKnock } from "../audio.js";
import { chartSVG } from "../parts/chart.js";
import { openDialog } from "../parts/dialog.js";
import { save, state } from "../state.js";

const START = 1000;     // coins
const FEE = 2;          // coins for every order
const MAX_RISK = 20;    // coins: 2% of 1000
const HISTORY = 12;     // days shown before the first turn
const AMOUNTS = [5, 10, 20, 40];
const STOPS = [5, 10, 15];   // per cent below the price

const coins = (amount) => amount.toFixed(2);

// One random day. The price takes 12 small steps, up or down by chance.
function nextCandle(previousClose) {
  let price = previousClose * (1 + (Math.random() - 0.5) * 0.02);   // it can jump overnight
  const open = price;
  let high = price;
  let low = price;
  for (let i = 0; i < 12; i += 1) {
    price *= 1 + (Math.random() - 0.5) * 0.03;
    high = Math.max(high, price);
    low = Math.min(low, price);
  }
  return [open, high, low, price];
}

// onClose is told whether the level was finished.
export function openTrade(level, onClose) {
  const market = level.market;
  let won = false;
  let candles, day, cash, shares, stop, fees, trades, firstPrice;

  const dialog = openDialog({
    label: `Level ${level.number}: ${market.topic}`,
    className: "trade-card",
    onClose: () => onClose(won),
    html: '<button class="link close" data-close>Leave</button><div class="market"></div>',
  });
  const page = dialog.querySelector(".market");
  const price = () => candles.at(-1)[3];
  const total = () => cash + shares * price();

  function start() {
    candles = [nextCandle(20)];
    while (candles.length < HISTORY) candles.push(nextCandle(price()));
    [day, cash, shares, stop, fees, trades] = [1, START, 0, null, 0, 0];
    firstPrice = price();
    draw(market.goal);
  }

  // ---- drawing ----

  function draw(message) {
    const amount = page.querySelector("#amount")?.value ?? "10";
    const percent = page.querySelector("#stop")?.value ?? "10";
    const option = (value, chosen, text) => `<option value="${value}" ${String(value) === chosen ? "selected" : ""}>${text}</option>`;

    page.innerHTML = `
      <p class="small market-title">Level ${level.number}: ${market.topic}</p>
      <div class="chart-box">${chartSVG(candles, { lines: stop ? [{ price: stop, name: "your stop" }] : [] })}</div>
      <dl class="numbers">
        <div><dt>Day</dt><dd>${day} of ${market.days}</dd></div>
        <div><dt>Price</dt><dd>${coins(price())}</dd></div>
        <div><dt>Cash</dt><dd>${coins(cash)}</dd></div>
        <div><dt>Shares</dt><dd>${shares}</dd></div>
        <div><dt>Total</dt><dd>${coins(total())}</dd></div>
      </dl>
      <p class="market-says" role="status">${message}</p>
      <div class="row trade-row">
        ${market.stops ? `<label>Stop <select id="stop">${STOPS.map((n) => option(n, percent, `${n}% below`)).join("")}</select></label>` : ""}
        <label>Shares <select id="amount">${AMOUNTS.map((n) => option(n, amount, n)).join("")}</select></label>
        <button class="button" id="buy">Buy</button>
        <button class="button button-quiet" id="sell" ${shares ? "" : "disabled"}>Sell all</button>
        <button class="button button-quiet" id="wait">${day === market.days ? "End the last day" : "Next day"}</button>
      </div>
      <p class="small">Pretend coins and random prices. Each order costs ${FEE} coins.</p>`;

    page.querySelector("#buy").addEventListener("click", () => turn(buy, "#buy"));
    page.querySelector("#sell").addEventListener("click", () => turn(sell, "#wait"));
    page.querySelector("#wait").addEventListener("click", () => turn(nextDay, "#wait"));
  }

  // Does one action, then draws the market again with what happened.
  function turn(action, focus) {
    const message = action();
    if (!message) return;   // the market has closed
    draw(message);
    page.querySelector(focus).focus({ preventScroll: true });
  }

  // ---- the three actions ----

  function buy() {
    const amount = Number(page.querySelector("#amount").value);
    const cost = amount * price() + FEE;
    if (cost > cash) return `That costs ${coins(cost)} coins, and you have ${coins(cash)}. Choose fewer shares.`;

    if (market.stops) {
      if (shares) return "You already have a trade open. Sell it before you start another one.";
      const lossPerShare = price() * (Number(page.querySelector("#stop").value) / 100);
      const risk = lossPerShare * amount;
      if (risk > MAX_RISK) {
        return `Not yet. If your stop is hit you lose about ${coins(lossPerShare)} on each share: ${coins(risk)} coins in all. Your rule is ${MAX_RISK}. Buy fewer shares, or move the stop closer.`;
      }
      stop = price() - lossPerShare;
    }
    cash -= cost;
    shares += amount;
    fees += FEE;
    trades += 1;
    return `You bought ${amount} shares for ${coins(cost)} coins, fee included.${stop ? ` They will be sold if the price falls to ${coins(stop)}.` : ""}`;
  }

  function sellAt(sellPrice) {
    const amount = shares;
    cash += amount * sellPrice - FEE;
    fees += FEE;
    shares = 0;
    stop = null;
    return `${amount} shares sold at ${coins(sellPrice)}. You now have ${coins(cash)} coins.`;
  }

  const sell = () => sellAt(price());

  function nextDay() {
    if (day === market.days) {
      finish();
      return "";
    }
    day += 1;
    const before = price();
    candles.push(nextCandle(before));
    const [open, , low] = candles.at(-1);

    if (stop && low <= stop) {
      playHeartbeat();
      return `Your stop was hit. ${sellAt(Math.min(open, stop))}`;   // a jump overnight can skip past the stop
    }
    playKnock();
    const change = (price() / before - 1) * 100;
    return `Day ${day}. The price ${change >= 0 ? "rose" : "fell"} ${Math.abs(change).toFixed(1)}%.`;
  }

  // ---- the end ----

  function finish() {
    const passed = trades > 0;
    if (shares) sell();
    const gain = cash - START;
    const heldShares = Math.floor((START - FEE) / firstPrice);
    const heldGain = heldShares * (price() - firstPrice) - FEE * 2;
    const signed = (amount) => `${amount >= 0 ? "+" : "−"}${coins(Math.abs(amount))}`;

    if (passed) {
      won = true;
      if (!state.lessons.includes(level.id)) state.lessons.push(level.id);
      save();
    }
    page.innerHTML = `
      <h2>The market is closed</h2>
      <div class="chart-box">${chartSVG(candles)}</div>
      <dl class="numbers">
        <div><dt>Your result</dt><dd>${signed(gain)}</dd></div>
        <div><dt>Fees you paid</dt><dd>${coins(fees)}</dd></div>
        <div><dt>Buying on day 1 and holding</dt><dd>${signed(heldGain)}</dd></div>
      </dl>
      <p>${passed ? market.notice : "You only watched. Waiting is often wise, but this level needs at least one trade."}</p>
      <div class="row">
        ${passed ? '<button class="button" id="done" data-close>Finish level</button>' : ""}
        <button class="button button-quiet" id="again">Play it again</button>
      </div>`;
    page.querySelector("#again").addEventListener("click", start);
    page.querySelector("#done, #again").focus();
  }

  start();
  page.querySelector("#buy").focus({ preventScroll: true });
}
