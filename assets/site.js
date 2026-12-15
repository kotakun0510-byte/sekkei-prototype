/* ○○設計室（仮） 共通スクリプト
   事務所情報・お知らせ・実績ピックアップは assets/data.js の共有データから描画する。 */
(function () {
  "use strict";
  var data = window.SITE_DATA || {};
  var base = (document.body && document.body.getAttribute("data-base")) || "";

  /* ---------- 事務所情報の反映 ---------- */
  function fillOffice() {
    var office = data.office;
    if (!office) return;
    document.querySelectorAll("[data-office]").forEach(function (el) {
      var key = el.getAttribute("data-office");
      if (office[key] != null) el.textContent = office[key];
    });
    document.querySelectorAll("[data-office-address]").forEach(function (el) {
      el.textContent = office.postalCode + " " + office.address;
    });
  }

  /* ---------- お知らせ（最新2件） ---------- */
  function renderNews() {
    var list = document.querySelector("[data-news]");
    if (!list || !data.news) return;
    list.innerHTML = "";
    data.news.slice(0, 2).forEach(function (item) {
      var li = document.createElement("li");
      if (item.photo) {
        var img = document.createElement("img");
        img.className = "news-photo";
        img.src = base + item.photo;
        img.alt = item.photoAlt || "";
        img.loading = "lazy";
        img.width = 800; img.height = 600;
        li.appendChild(img);
      }
      var time = document.createElement("time");
      time.textContent = item.date;
      var span = document.createElement("span");
      span.textContent = item.title;
      li.appendChild(time);
      li.appendChild(span);
      list.appendChild(li);
    });
  }

  /* ---------- 実績ピックアップ（注目フラグ） ---------- */
  function specRow(term, value) {
    var div = document.createElement("div");
    var dt = document.createElement("dt");
    dt.textContent = term;
    var dd = document.createElement("dd");
    dd.textContent = value;
    div.appendChild(dt);
    div.appendChild(dd);
    return div;
  }
  function renderPickup() {
    var grid = document.querySelector("[data-pickup]");
    if (!grid || !data.works) return;
    grid.innerHTML = "";
    data.works.filter(function (w) { return w.featured; }).slice(0, 3).forEach(function (w) {
      var a = document.createElement("a");
      a.className = "work-card";
      a.href = base + "works/index.html#" + w.type;
      a.setAttribute("aria-label", w.name + "の実績一覧へ");
      var thumb = document.createElement("div");
      thumb.className = "thumb";
      var img = document.createElement("img");
      img.src = base + w.photos[0].src;
      img.alt = w.photos[0].alt;
      img.loading = "lazy";
      img.width = 800; img.height = 600;
      thumb.appendChild(img);
      var body = document.createElement("div");
      body.className = "body";
      var badge = document.createElement("span");
      badge.className = "type-badge";
      badge.textContent = w.typeLabel;
      var h = document.createElement("h3");
      h.textContent = w.name;
      var dl = document.createElement("dl");
      dl.className = "spec-list";
      dl.appendChild(specRow("所在地エリア", w.area));
      dl.appendChild(specRow("延床面積", w.floorArea));
      dl.appendChild(specRow("竣工年", w.year));
      body.appendChild(badge);
      body.appendChild(h);
      body.appendChild(dl);
      a.appendChild(thumb);
      a.appendChild(body);
      grid.appendChild(a);
    });
  }

  /* ---------- スマホメニュー ---------- */
  function initMenu() {
    var btn = document.querySelector(".menu-btn");
    var nav = document.querySelector(".main-nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("menu-open", open);
    });
  }

  /* ---------- 実績ページ: 種別切替 ---------- */
  function initWorksFilter() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".works-tab"));
    var groups = Array.prototype.slice.call(document.querySelectorAll(".works-group"));
    if (!tabs.length || !groups.length) return;

    // 件数を共有データから数えてタブに表示する
    var counts = { all: 0, house: 0, duplex: 0, shop: 0 };
    if (data.works) {
      data.works.forEach(function (w) { counts.all++; counts[w.type]++; });
    }
    tabs.forEach(function (tab) {
      var type = tab.getAttribute("data-filter");
      var countEl = tab.querySelector(".count");
      if (countEl && counts[type] != null) countEl.textContent = counts[type];
    });

    function select(type, pushHash) {
      tabs.forEach(function (tab) {
        tab.setAttribute("aria-selected", tab.getAttribute("data-filter") === type ? "true" : "false");
      });
      groups.forEach(function (group) {
        group.hidden = !(type === "all" || group.getAttribute("data-group") === type);
      });
      if (pushHash) {
        var hash = type === "all" ? "all" : type;
        if (history.replaceState) history.replaceState(null, "", "#" + hash);
      }
    }
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        select(tab.getAttribute("data-filter"), true);
      });
    });
    function fromHash() {
      var hash = (location.hash || "").replace("#", "");
      if (hash === "house" || hash === "duplex" || hash === "shop") select(hash, false);
      else select("all", false);
    }
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }

  /* ---------- 実績ページ: 拡大ビュー ---------- */
  function initDialog() {
    var dialog = document.querySelector(".work-dialog");
    if (!dialog || !data.works) return;
    var img = dialog.querySelector(".dialog-photo img");
    var title = dialog.querySelector(".dialog-title");
    var specs = dialog.querySelector(".dialog-specs");
    var points = dialog.querySelector(".dialog-points");
    var count = dialog.querySelector(".dialog-count");
    var consult = dialog.querySelector(".dialog-consult");
    var prevBtn = dialog.querySelector(".dialog-prev");
    var nextBtn = dialog.querySelector(".dialog-next");
    var current = null;
    var index = 0;
    var lastFocused = null;

    function showPhoto() {
      var photo = current.photos[index];
      img.src = base + photo.src;
      img.alt = photo.alt;
      img.style.aspectRatio = photo.ratio === "3:4" ? "3 / 4" : "4 / 3";
      count.textContent = (index + 1) + " / " + current.photos.length;
    }
    function open(id, trigger) {
      current = data.works.filter(function (w) { return w.id === id; })[0];
      if (!current) return;
      index = 0;
      lastFocused = trigger || document.activeElement;
      title.textContent = current.name;
      points.textContent = current.points;
      specs.innerHTML = "";
      [["種別", current.typeLabel], ["所在地エリア", current.area],
       ["延床面積", current.floorArea], ["構造", current.structure], ["竣工年", current.year]
      ].forEach(function (pair) { specs.appendChild(specRow(pair[0], pair[1])); });
      consult.href = base + "contact/index.html#type=" + current.consultType;
      showPhoto();
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      document.body.style.overflow = "hidden";
    }
    function close() {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
    dialog.addEventListener("close", function () {
      document.body.style.overflow = "";
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    });
    document.querySelectorAll(".work-card[data-work-id]").forEach(function (card) {
      card.addEventListener("click", function () { open(card.getAttribute("data-work-id"), card); });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open(card.getAttribute("data-work-id"), card);
        }
      });
    });
    prevBtn.addEventListener("click", function () {
      index = (index - 1 + current.photos.length) % current.photos.length;
      showPhoto();
    });
    nextBtn.addEventListener("click", function () {
      index = (index + 1) % current.photos.length;
      showPhoto();
    });
    dialog.querySelector(".dialog-close").addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (!dialog.open) return;
      if (e.key === "ArrowLeft") prevBtn.click();
      if (e.key === "ArrowRight") nextBtn.click();
    });
    // スワイプで写真送り
    var startX = null;
    dialog.addEventListener("touchstart", function (e) {
      startX = e.changedTouches[0].clientX;
    }, { passive: true });
    dialog.addEventListener("touchend", function (e) {
      if (startX == null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) { if (dx < 0) nextBtn.click(); else prevBtn.click(); }
      startX = null;
    }, { passive: true });
  }

  /* ---------- 流れページ: よくある質問 ---------- */
  function initFaq() {
    document.querySelectorAll(".faq-item").forEach(function (item) {
      var btn = item.querySelector(".faq-q");
      var panel = item.querySelector(".faq-a");
      if (!btn || !panel) return;
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", open ? "false" : "true");
        panel.hidden = open;
      });
    });
  }

  /* ---------- お問い合わせフォーム ---------- */
  var FORM_ACCESS_KEY = "302c105f-f814-4b81-8849-c68d31f43610";
  function initForm() {
    var form = document.querySelector(".contact-form");
    if (!form) return;
    // 遷移元に応じて相談種別を初期選択する（?type= と #type= の両方に対応）
    var params = new URLSearchParams(location.search);
    var typeParam = params.get("type");
    if (!typeParam && location.hash.indexOf("type=") >= 0) {
      typeParam = new URLSearchParams(location.hash.slice(1)).get("type");
    }
    var typeSelect = form.querySelector("#field-type");
    if (typeSelect && typeParam) {
      var valid = ["new", "reform", "business", "other"];
      if (valid.indexOf(typeParam) >= 0) typeSelect.value = typeParam;
    }
    var done = document.querySelector(".form-done");

    function setError(field, message) {
      var error = form.querySelector('[data-error-for="' + field.id + '"]');
      if (message) {
        if (error) { error.textContent = "※ " + message; error.hidden = false; }
        field.setAttribute("aria-invalid", "true");
      } else {
        if (error) { error.textContent = ""; error.hidden = true; }
        field.removeAttribute("aria-invalid");
      }
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstError = null;
      function check(field, message) {
        setError(field, message);
        if (message && !firstError) firstError = field;
      }
      var name = form.querySelector("#field-name");
      var email = form.querySelector("#field-email");
      var content = form.querySelector("#field-content");
      var consent = form.querySelector("#field-consent");
      check(name, name.value.trim() ? "" : "氏名を入力してください。");
      var emailMsg = "";
      if (!email.value.trim()) emailMsg = "メールアドレスを入力してください。";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) emailMsg = "メールアドレスの形式で入力してください。";
      check(email, emailMsg);
      if (typeSelect) check(typeSelect, typeSelect.value ? "" : "相談種別を選んでください。");
      check(content, content.value.trim() ? "" : "相談内容を入力してください。");
      // 同意チェックは直下のエラー表示へ
      var consentError = form.querySelector('[data-error-for="field-consent"]');
      if (!consent.checked) {
        if (consentError) { consentError.textContent = "※ 個人情報の取扱いへの同意が必要です。"; consentError.hidden = false; }
        consent.setAttribute("aria-invalid", "true");
        if (!firstError) firstError = consent;
      } else {
        if (consentError) { consentError.textContent = ""; consentError.hidden = true; }
        consent.removeAttribute("aria-invalid");
      }
      if (firstError) { firstError.focus(); return; }
      // フォーム送信サービス（Web3Forms）へ送り、届いたら完了表示に切り替える
      var submitBtn = form.querySelector(".form-submit");
      var submitError = form.querySelector("#error-submit");
      if (submitError) { submitError.hidden = true; submitError.textContent = ""; }
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "送信中…"; }
      var typeLabel = typeSelect ? typeSelect.options[typeSelect.selectedIndex].textContent : "";
      var payload = {
        access_key: FORM_ACCESS_KEY,
        subject: "【初回相談】" + name.value.trim() + " 様より",
        from_name: "○○設計室（仮）ホームページ",
        "氏名": name.value.trim(),
        "メールアドレス": email.value.trim(),
        "電話番号": (form.querySelector("#field-tel") || {}).value || "",
        "相談種別": typeLabel,
        "建築予定地のエリア": (form.querySelector("#field-area") || {}).value || "",
        "希望時期": (form.querySelector("#field-timing") || {}).value || "",
        "相談内容": content.value.trim(),
        botcheck: ""
      };
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      }).then(function (res) { return res.json(); }).then(function (data) {
        if (!data || !data.success) throw new Error("send failed");
        form.hidden = true;
        if (done) {
          done.hidden = false;
          var heading = done.querySelector("h2");
          if (heading) { heading.setAttribute("tabindex", "-1"); heading.focus(); }
        }
        window.scrollTo(0, 0);
      }).catch(function () {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "送信する"; }
        if (submitError) {
          submitError.textContent = "※ 送信できませんでした。お手数ですが、お電話でご連絡ください。";
          submitError.hidden = false;
        }
      });
    });
    ["input", "change"].forEach(function (evt) {
      form.addEventListener(evt, function (e) {
        if (e.target && e.target.id) setError(e.target, "");
      });
    });
  }


  /* ---------- ページトップ（範囲内で右から出現） ---------- */
  function initPagetop() {
    var btn = document.querySelector(".pagetop");
    if (!btn) return;
    var toggle = function () {
      btn.classList.toggle("is-visible", window.scrollY > 400);
    };
    window.addEventListener("scroll", toggle, { passive: true });
    toggle();
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- 流れページ: ステップと料金表（共通データから生成） ---------- */
  function renderFlow() {
    var list = document.querySelector(".flow-steps");
    if (list && data.flowSteps) {
      list.innerHTML = "";
      data.flowSteps.forEach(function (st) {
        var li = document.createElement("li");
        li.className = "flow-step";
        if (st.supervision) li.id = "supervision";
        var num = document.createElement("span");
        num.className = "step-num";
        num.setAttribute("aria-hidden", "true");
        num.textContent = st.num;
        var photo = document.createElement("div");
        photo.className = "step-photo";
        var img = document.createElement("img");
        img.src = st.src; img.alt = st.alt;
        img.width = 800; img.height = 600; img.loading = "lazy";
        photo.appendChild(img);
        var body = document.createElement("div");
        body.className = "step-body";
        var h3 = document.createElement("h3");
        h3.textContent = st.title;
        var period = document.createElement("p");
        period.className = "period"; period.textContent = st.period;
        var client = document.createElement("p");
        client.className = "client"; client.textContent = st.client;
        var text = document.createElement("p");
        text.textContent = st.text;
        body.appendChild(h3); body.appendChild(period); body.appendChild(client); body.appendChild(text);
        li.appendChild(num); li.appendChild(photo); li.appendChild(body);
        list.appendChild(li);
      });
    }
    var tbody = document.querySelector(".fee-table tbody");
    if (tbody && data.fees) {
      tbody.innerHTML = "";
      data.fees.forEach(function (f) {
        var tr = document.createElement("tr");
        var th = document.createElement("th");
        th.scope = "row"; th.textContent = f.scale;
        var td1 = document.createElement("td");
        td1.setAttribute("data-label", f.costLabel); td1.textContent = f.cost;
        var td2 = document.createElement("td");
        td2.setAttribute("data-label", f.feeLabel); td2.textContent = f.fee;
        tr.appendChild(th); tr.appendChild(td1); tr.appendChild(td2);
        tbody.appendChild(tr);
      });
    }
  }
  document.addEventListener("DOMContentLoaded", function () {
    fillOffice();
    renderNews();
    renderPickup();
    renderFlow();
    initMenu();
    initWorksFilter();
    initDialog();
    initFaq();
    initForm();
    initPagetop();
  });
})();
