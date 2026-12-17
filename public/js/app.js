(function () {
  "use strict";

  var DATA = window.CHARACTER_DATA;
  var TPL = window.CHARACTER_TEMPLATES || { sections: [], templates: [] };
  var STORAGE_KEY = "character-builder:v1";
  var OUTFIT_SETS = ["costume", "swimwear"];
  var OUTFIT_LAYERS = ["tops", "bottoms", "outer"];
  var IMAGE_EXTS = ["webp", "png", "jpg"];

  /* ---------- データの下準備 ---------- */
  var cats = DATA.categories;
  var catById = {};
  cats.forEach(function (c) {
    if (c.optionsFrom) {
      var src = cats.filter(function (x) { return x.id === c.optionsFrom; })[0];
      c.options = src.options.map(function (o) { return Object.assign({}, o); });
    }
    c.optById = {};
    c.options.forEach(function (o) { c.optById[o.id] = o; });
    catById[c.id] = c;
  });

  /* ---------- 状態 ---------- */
  var state = {};

  function sanitize(raw) {
    var out = {};
    Object.keys(raw || {}).forEach(function (cid) {
      var c = catById[cid];
      if (!c) return;
      var v = raw[cid];
      if (c.multi) {
        var arr = (Array.isArray(v) ? v : String(v).split(",")).filter(function (id) { return c.optById[id]; });
        if (arr.length) out[cid] = arr;
      } else if (typeof v === "string" && c.optById[v]) {
        out[cid] = v;
      }
    });
    if (out.swimwear) delete out.costume;
    if (out.costume || out.swimwear) OUTFIT_LAYERS.forEach(function (id) { delete out[id]; });
    return out;
  }

  function loadState() {
    if (location.hash.length > 1) {
      var params = new URLSearchParams(location.hash.slice(1));
      var raw = {};
      params.forEach(function (v, k) { raw[k] = catById[k] && catById[k].multi ? v.split(",") : v; });
      var s = sanitize(raw);
      if (Object.keys(s).length) return s;
    }
    try { return sanitize(JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")); }
    catch (e) { return {}; }
  }

  function stateToQuery() {
    var p = new URLSearchParams();
    cats.forEach(function (c) {
      var v = state[c.id];
      if (v == null) return;
      p.set(c.id, Array.isArray(v) ? v.join(",") : v);
    });
    return p.toString();
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* noop */ }
    var q = stateToQuery();
    var url = location.pathname + location.search + (q ? "#" + q : "");
    history.replaceState(history.state, "", url);
  }

  function selectedOptions(c) {
    var v = state[c.id];
    if (v == null) return [];
    return (Array.isArray(v) ? v : [v]).map(function (id) { return c.optById[id]; });
  }

  /* ---------- 画像（拡張子フォールバック＋準備中プレースホルダー） ---------- */
  var resolved = {};

  function placeholderSrc(label) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">' +
      '<rect width="200" height="200" fill="#eef0f5"/>' +
      '<g fill="#cfd3de"><circle cx="100" cy="78" r="30"/><path d="M42 170c4-34 28-52 58-52s54 18 58 52z"/></g>' +
      '<text x="100" y="192" font-size="13" text-anchor="middle" fill="#8a90a0" font-family="sans-serif">' +
      escapeXml(label || "画像準備中") + "</text></svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function noneSrc() {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">' +
      '<rect width="200" height="200" fill="#f4f5f8"/>' +
      '<circle cx="100" cy="100" r="44" fill="none" stroke="#b7bcc9" stroke-width="10"/>' +
      '<path d="M69 131 131 69" stroke="#b7bcc9" stroke-width="10" stroke-linecap="round"/></svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function escapeXml(s) {
    return String(s).replace(/[<>&"']/g, function (ch) {
      return { "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" }[ch];
    });
  }

  function makeImg(c, o) {
    var img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    img.loading = "lazy";
    if (o.none) { img.src = noneSrc(); return img; }
    var key = c.id + "/" + o.id;
    if (resolved[key]) { img.src = resolved[key]; return img; }
    var i = 0;
    var tryNext = function () {
      if (i >= IMAGE_EXTS.length) {
        img.onerror = null;
        resolved[key] = placeholderSrc("画像準備中");
        img.src = resolved[key];
        img.classList.add("is-placeholder");
        return;
      }
      img.src = "images/" + c.id + "/" + o.id + "." + IMAGE_EXTS[i++];
    };
    img.onload = function () { if (!img.classList.contains("is-placeholder")) resolved[key] = img.src; img.onload = null; };
    img.onerror = tryNext;
    tryNext();
    return img;
  }

  function makeVisual(c, o, cls) {
    var wrap = document.createElement("span");
    wrap.className = "visual " + (cls || "");
    if (c.type === "image") {
      wrap.appendChild(makeImg(c, o));
    } else if (c.type === "color") {
      wrap.classList.add("visual-color");
      wrap.style.setProperty("--swatch", o.hex);
    } else {
      wrap.classList.add("visual-text");
      wrap.textContent = o.label.charAt(0);
    }
    return wrap;
  }

  /* ---------- ビルダー（項目一覧） ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var builder = $("builder");
  var fieldButtons = {};

  function renderBuilder() {
    var nav = $("groupnav");
    if (TPL.templates.length) {
      var intro = document.createElement("section");
      intro.className = "tpl-intro";
      intro.innerHTML =
        '<div><h2>テンプレートから始める</h2><p>よくある組み合わせ ' + TPL.templates.length +
        ' 種類から選んで、気になる項目だけ変えられます。</p></div>';
      var tb = document.createElement("button");
      tb.type = "button";
      tb.className = "btn btn-primary";
      tb.id = "btn-templates";
      tb.setAttribute("aria-haspopup", "dialog");
      tb.textContent = "テンプレートを見る";
      tb.addEventListener("click", openTemplates);
      intro.appendChild(tb);
      builder.appendChild(intro);
    }
    DATA.groups.forEach(function (g) {
      var link = document.createElement("a");
      link.href = "#group-" + g.id;
      link.textContent = g.label;
      link.dataset.group = g.id;
      link.addEventListener("click", function (e) {
        e.preventDefault();
        $("group-" + g.id).scrollIntoView({ behavior: "smooth", block: "start" });
      });
      nav.appendChild(link);

      var sec = document.createElement("section");
      sec.className = "group";
      sec.id = "group-" + g.id;
      var h = document.createElement("h2");
      h.textContent = g.label;
      sec.appendChild(h);
      var grid = document.createElement("div");
      grid.className = "fields";
      cats.filter(function (c) { return c.group === g.id; }).forEach(function (c) {
        var field = document.createElement("div");
        field.className = "field";
        var label = document.createElement("span");
        label.className = "field-label";
        label.id = "label-" + c.id;
        label.textContent = c.label;
        if (c.multi) {
          var m = document.createElement("small");
          m.textContent = "複数可";
          label.appendChild(m);
        }
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "select";
        btn.setAttribute("aria-haspopup", "dialog");
        btn.setAttribute("aria-labelledby", "label-" + c.id + " value-" + c.id);
        btn.addEventListener("click", function () { openPicker(c.id); });
        field.appendChild(label);
        field.appendChild(btn);
        grid.appendChild(field);
        fieldButtons[c.id] = btn;
      });
      sec.appendChild(grid);
      builder.appendChild(sec);
    });

    // 表示中のグループをナビでハイライト
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var gid = en.target.id.replace("group-", "");
          Array.prototype.forEach.call(nav.children, function (a) {
            var on = a.dataset.group === gid;
            a.classList.toggle("is-active", on);
            if (on && a.scrollIntoView && nav.scrollWidth > nav.clientWidth) {
              nav.scrollTo({ left: a.offsetLeft - 16, behavior: "smooth" });
            }
          });
        });
      }, { rootMargin: "-120px 0px -60% 0px" });
      Array.prototype.forEach.call(builder.querySelectorAll(".group"), function (s) { io.observe(s); });
    }
  }

  function updateField(c) {
    var btn = fieldButtons[c.id];
    btn.textContent = "";
    var sel = selectedOptions(c);
    var thumbs = document.createElement("span");
    thumbs.className = "select-thumbs";
    if (sel.length) {
      sel.slice(0, 3).forEach(function (o) { thumbs.appendChild(makeVisual(c, o, "visual-sm")); });
    } else {
      var empty = document.createElement("span");
      empty.className = "visual visual-sm visual-empty";
      empty.textContent = "?";
      thumbs.appendChild(empty);
    }
    var text = document.createElement("span");
    text.className = "select-text";
    text.id = "value-" + c.id;
    text.textContent = sel.length ? sel.map(function (o) { return o.label; }).join("、") : "未選択";
    btn.classList.toggle("is-empty", !sel.length);
    var chev = document.createElement("span");
    chev.className = "chev";
    chev.setAttribute("aria-hidden", "true");
    btn.appendChild(thumbs);
    btn.appendChild(text);
    btn.appendChild(chev);
  }

  /* ---------- 選択パネル ---------- */
  var picker = $("picker");
  var pickerBody = $("picker-body");
  var currentCat = null;
  var pickerHistory = false;

  function openPicker(cid) {
    var c = catById[cid];
    currentCat = c;
    $("picker-title").textContent = c.label;
    var hint = c.hint || (c.type === "image" ? "サンプル画像をタップして選んでください" : "");
    $("picker-hint").textContent = hint;
    $("picker-hint").hidden = !hint;
    $("picker-foot").hidden = !c.multi;
    $("picker-zoom").hidden = c.type !== "image";
    picker.dataset.type = c.type;
    renderPickerOptions();
    showDialog();
  }

  function showDialog() {
    if (typeof picker.showModal === "function") picker.showModal();
    else picker.setAttribute("open", "");
    document.documentElement.classList.add("no-scroll");
    pickerBody.scrollTop = 0;
    // スマホの「戻る」でパネルを閉じられるように履歴を1つ積む
    history.pushState({ picker: true }, "", location.href);
    pickerHistory = true;
    var sel = pickerBody.querySelector('[aria-pressed="true"]');
    if (sel) sel.scrollIntoView({ block: "center" });
  }

  function closePicker(fromPop) {
    if (!picker.open) return;
    if (typeof picker.close === "function") picker.close();
    else picker.removeAttribute("open");
    document.documentElement.classList.remove("no-scroll");
    if (pickerHistory && !fromPop) { pickerHistory = false; history.back(); }
    pickerHistory = false;
    var back = currentCat ? fieldButtons[currentCat.id] : $("btn-templates");
    if (back) back.focus({ preventScroll: true });
  }

  /* ---------- テンプレート ---------- */
  var THUMB_CATS = ["species", "costume", "swimwear", "hairstyle", "tops", "outer", "bottoms"];
  var DOT_CATS = ["hairColor", "eyeColor", "mainColor", "subColor"];

  function openTemplates() {
    currentCat = null;
    $("picker-title").textContent = "テンプレート集";
    $("picker-hint").textContent = "選ぶと全項目に反映されます。あとから1項目ずつ変更できます。";
    $("picker-hint").hidden = false;
    $("picker-foot").hidden = true;
    $("picker-zoom").hidden = true;
    picker.dataset.type = "template";
    pickerBody.textContent = "";
    TPL.sections.forEach(function (sec) {
      var items = TPL.templates.filter(function (t) { return t.section === sec.id; });
      if (!items.length) return;
      var h = document.createElement("h3");
      h.className = "options-section";
      h.textContent = sec.label;
      pickerBody.appendChild(h);
      var list = document.createElement("div");
      list.className = "options options-template";
      items.forEach(function (t) { list.appendChild(templateCard(t)); });
      pickerBody.appendChild(list);
    });
    showDialog();
  }

  function templateCard(t) {
    var vals = sanitize(t.values);
    var b = document.createElement("button");
    b.type = "button";
    b.className = "option tpl-card";
    var mosaic = document.createElement("span");
    mosaic.className = "tpl-mosaic";
    THUMB_CATS.forEach(function (cid) {
      var c = catById[cid], o = c.optById[vals[cid]];
      if (o && !o.none && mosaic.children.length < 3) mosaic.appendChild(makeVisual(c, o));
    });
    b.appendChild(mosaic);
    var dots = document.createElement("span");
    dots.className = "tpl-dots";
    DOT_CATS.forEach(function (cid) {
      var c = catById[cid], o = c.optById[vals[cid]];
      if (!o) return;
      var d = document.createElement("span");
      d.style.background = o.hex;
      d.title = c.label + "：" + o.label;
      dots.appendChild(d);
    });
    var label = document.createElement("span");
    label.className = "option-label";
    label.textContent = t.label;
    var desc = document.createElement("span");
    desc.className = "option-desc";
    desc.textContent = t.desc || "";
    var text = document.createElement("span");
    text.className = "tpl-text";
    text.appendChild(label);
    text.appendChild(dots);
    text.appendChild(desc);
    b.appendChild(text);
    b.addEventListener("click", function () { applyTemplate(t); });
    return b;
  }

  function applyTemplate(t) {
    if (Object.keys(state).length && !confirm("「" + t.label + "」を読み込みます。今の選択は置き換えられます。よろしいですか？")) return;
    state = sanitize(t.values);
    commit();
    closePicker();
    toast("「" + t.label + "」を読み込みました");
  }

  function renderPickerOptions() {
    var c = currentCat;
    pickerBody.textContent = "";
    var list = document.createElement("div");
    list.className = "options options-" + c.type;
    list.setAttribute("role", "group");
    list.setAttribute("aria-label", c.label + "の選択肢");
    var sel = selectedOptions(c).map(function (o) { return o.id; });

    if (!c.multi) {
      list.appendChild(optionCard(c, null, sel.length === 0));
    }
    var lastSection = null;
    c.options.forEach(function (o) {
      // sections がある項目は見出しで区切る（例：地毛の色／染髪・アニメ調の色）
      if (c.sections && o.section && o.section !== lastSection) {
        lastSection = o.section;
        if (list.children.length) pickerBody.appendChild(list);
        var h = document.createElement("h3");
        h.className = "options-section";
        h.textContent = c.sections[o.section];
        pickerBody.appendChild(h);
        list = list.cloneNode(false);
      }
      list.appendChild(optionCard(c, o, sel.indexOf(o.id) !== -1));
    });
    pickerBody.appendChild(list);
  }

  function optionCard(c, o, pressed) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "option" + (o ? "" : " option-unset");
    b.setAttribute("aria-pressed", pressed ? "true" : "false");
    if (o) {
      b.appendChild(makeVisual(c, o, "visual-card"));
    } else {
      var v = document.createElement("span");
      v.className = "visual visual-card visual-empty";
      v.textContent = "?";
      b.appendChild(v);
    }
    var t = document.createElement("span");
    t.className = "option-label";
    t.textContent = o ? o.label : "未選択";
    b.appendChild(t);
    if (o && o.desc) {
      var d = document.createElement("span");
      d.className = "option-desc";
      d.textContent = o.desc;
      b.appendChild(d);
    }
    b.addEventListener("click", function () { choose(c, o); });
    return b;
  }

  function choose(c, o) {
    if (c.multi) {
      var cur = (state[c.id] || []).slice();
      if (!o) cur = [];
      else if (o.none) cur = cur.indexOf(o.id) === -1 ? [o.id] : [];
      else {
        cur = cur.filter(function (id) { return !c.optById[id].none; });
        var i = cur.indexOf(o.id);
        if (i === -1) cur.push(o.id); else cur.splice(i, 1);
      }
      if (cur.length) state[c.id] = cur; else delete state[c.id];
      commit(c);
      renderPickerOptions();
    } else {
      if (o) state[c.id] = o.id; else delete state[c.id];
      if (o && OUTFIT_SETS.indexOf(c.id) !== -1) {
        OUTFIT_SETS.concat(OUTFIT_LAYERS).forEach(function (id) {
          if (id !== c.id) delete state[id];
        });
        commit();
      } else if (o && (state.costume || state.swimwear) && OUTFIT_LAYERS.indexOf(c.id) !== -1) {
        OUTFIT_SETS.forEach(function (id) { delete state[id]; });
        commit();
      } else {
        commit(c);
      }
      closePicker();
    }
  }

  function commit(c) {
    if (c) updateField(c); else cats.forEach(updateField);
    renderSheet();
    saveState();
  }

  picker.addEventListener("click", function (e) {
    if (e.target === picker) closePicker(); // 背景タップで閉じる
  });
  picker.addEventListener("cancel", function (e) { e.preventDefault(); closePicker(); });
  $("picker-close").addEventListener("click", function () { closePicker(); });
  $("picker-done").addEventListener("click", function () { closePicker(); });
  $("picker-clear").addEventListener("click", function () {
    delete state[currentCat.id];
    commit(currentCat);
    renderPickerOptions();
  });
  $("picker-zoom").addEventListener("click", function () {
    var on = picker.classList.toggle("is-zoomed");
    this.setAttribute("aria-pressed", on ? "true" : "false");
  });
  window.addEventListener("popstate", function () {
    if (picker.open) closePicker(true);
    saveState(); // 戻った先の履歴にも最新の選択を反映
  });

  /* ---------- キャラクターシート ---------- */
  function renderSheet() {
    var total = cats.length;
    var done = cats.filter(function (c) { return state[c.id] != null; }).length;
    $("progress").textContent = done + " / " + total + " 項目";
    $("bottom-progress").textContent = done + " / " + total + " 項目を選択済み";

    var collage = $("collage");
    collage.textContent = "";
    cats.forEach(function (c) {
      selectedOptions(c).forEach(function (o) {
        if (o.none || c.type === "text") return;
        var fig = document.createElement("button");
        fig.type = "button";
        fig.className = "collage-item";
        fig.title = c.label + "：" + o.label;
        fig.appendChild(makeVisual(c, o, "visual-collage"));
        var cap = document.createElement("span");
        cap.textContent = o.label;
        fig.appendChild(cap);
        fig.addEventListener("click", function () { openPicker(c.id); });
        collage.appendChild(fig);
      });
    });
    collage.hidden = !collage.children.length;

    var dl = $("summary");
    dl.textContent = "";
    cats.forEach(function (c) {
      var sel = selectedOptions(c);
      var row = document.createElement("div");
      row.className = "summary-row" + (sel.length ? "" : " is-empty");
      var dt = document.createElement("dt");
      dt.textContent = c.label;
      var dd = document.createElement("dd");
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = sel.length ? sel.map(function (o) { return o.label; }).join("、") : "未選択";
      b.addEventListener("click", function () { openPicker(c.id); });
      dd.appendChild(b);
      row.appendChild(dt);
      row.appendChild(dd);
      dl.appendChild(row);
    });

    $("out-ja").value = buildJapanese();
    $("out-en").value = buildEnglish();
  }

  function buildJapanese() {
    var lines = [];
    DATA.groups.forEach(function (g) {
      var items = [];
      cats.filter(function (c) { return c.group === g.id; }).forEach(function (c) {
        var sel = selectedOptions(c);
        if (sel.length) items.push("・" + c.label + "：" + sel.map(function (o) { return o.label; }).join("、"));
      });
      if (items.length) lines.push("【" + g.label + "】", items.join("\n"));
    });
    return lines.length ? lines.join("\n") : "項目を選ぶとここに設定メモができます。";
  }

  function buildEnglish() {
    return window.CHARACTER_PROMPT.build(state);
  }

  /* ---------- 操作ボタン ---------- */
  var ONE_PIECE_TOPS = ["onepiece", "longdress", "kimono", "china", "robe", "maid",
    "overalls", "jumpsuit", "shirtdress", "pinafore", "wrapdress"];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  $("btn-random").addEventListener("click", function () {
    var outfitSelected = state.costume || state.swimwear;
    var randomCats = cats.filter(function (c) {
      return c.random !== false && (!outfitSelected || OUTFIT_LAYERS.indexOf(c.id) === -1);
    });
    var allFilled = randomCats.every(function (c) { return state[c.id] != null; });
    randomCats.forEach(function (c) {
      if (!allFilled && state[c.id] != null) return;
      // 地毛・現実的な色がある項目は、おまかせではそちらから選ぶ
      var pool = c.sections ? c.options.filter(function (o) { return o.section === "natural"; }) : c.options;
      var o = pick(pool);
      state[c.id] = c.multi ? [o.id] : o.id;
    });
    // 上下一体のトップスとボトムスの整合をとる
    if (!outfitSelected) {
      var tops = state.tops;
      if (ONE_PIECE_TOPS.indexOf(tops) !== -1) state.bottoms = "none";
      else if (state.bottoms === "none") state.bottoms = pick(catById.bottoms.options.filter(function (o) { return !o.none; })).id;
    }
    commit();
    toast(allFilled ? "すべてをランダムに選び直しました" : "未選択の項目をランダムに埋めました");
  });

  $("btn-reset").addEventListener("click", function () {
    if (!Object.keys(state).length) return;
    if (!confirm("すべての選択をリセットしますか？")) return;
    state = {};
    commit();
    toast("リセットしました");
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-copy]"), function (b) {
    b.addEventListener("click", function () {
      var v = $(b.dataset.copy).value;
      copyText(v).then(function () { toast("コピーしました"); });
    });
  });

  $("btn-share").addEventListener("click", function () {
    var url = location.href.split("#")[0] + "#" + stateToQuery();
    copyText(url).then(function () { toast("URLをコピーしました"); });
  });

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* noop */ }
    document.body.removeChild(ta);
  }

  var toastTimer;
  function toast(msg) {
    var t = $("toast");
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-show"); }, 1800);
  }

  $("btn-to-sheet").addEventListener("click", function () {
    $("sheet").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // シートが見えている間は下部バーを隠す
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      $("bottombar").classList.toggle("is-hidden", entries[0].isIntersecting);
    }, { threshold: 0.05 }).observe($("sheet"));
  }

  /* ---------- 起動 ---------- */
  state = loadState();
  renderBuilder();
  cats.forEach(updateField);
  renderSheet();
  saveState();
})();
