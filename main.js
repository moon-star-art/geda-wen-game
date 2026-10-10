(function () {
    const data = window.GAME_DATA;
    const app = document.getElementById("app");
    const bgLayer = document.getElementById("bg-layer");

    const MARK = ["甲", "乙", "丙"];
    const ENDING_TOTAL = 6;

    const HEALTH_LABEL = {
        critical: "病危",
        stable: "稳住",
        recovered: "康复"
    };

    const state = {
        character: null,
        currentId: null,
        steps: 0,
        unlocked: {},
        health: "critical"
    };

    function setBackground(path) {
        if (!path) {
            bgLayer.style.backgroundImage = "";
            return;
        }
        const probe = new Image();
        probe.onload = function () { bgLayer.style.backgroundImage = 'url("' + path + '")'; };
        probe.onerror = function () { bgLayer.style.backgroundImage = ""; };
        probe.src = path;
    }

    function el(tag, className, html) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (html !== undefined) node.innerHTML = html;
        return node;
    }

    function button(label, className) {
        const b = document.createElement("button");
        b.className = "btn " + (className || "");
        b.textContent = label;
        return b;
    }

    function screen() {
        while (app.firstChild) app.removeChild(app.firstChild);
        const s = el("section", "screen");
        app.appendChild(s);
        app.scrollTop = 0;

        return s;
    }

    function unlockedCount(charId) {
        const set = state.unlocked[charId];
        return set ? Object.keys(set).length : 0;
    }

    function goHome() {
        state.character = null;
        state.currentId = null;
        state.steps = 0;
        setBackground(data.bg);
        renderHome();
    }

    function renderHome() {
        const s = screen();
        const wrap = el("div", "title-wrap");

        wrap.appendChild(el("h1", "title-main", data.title));
        wrap.appendChild(el("p", "title-sub", data.subtitle));
        wrap.appendChild(el("div", "divider"));
        wrap.appendChild(el("p", "title-note", data.note));
        wrap.appendChild(el("p", "section-hint", "请选择你要扮演的角色"));

        const list = el("div", "card-list");
        data.characters.forEach(function (c) {
            const card = el("div", "card");
            card.appendChild(el("p", "card-line", c.line));
            card.appendChild(el("h3", "card-name", c.name));
            card.appendChild(el("p", "card-desc", "已解锁 " + unlockedCount(c.id) + " / " + ENDING_TOTAL + " 个结局"));
            card.addEventListener("click", function () { openIntro(c); });
            list.appendChild(card);
        });

        wrap.appendChild(list);
        s.appendChild(wrap);
    }

    function openIntro(c) {
        state.character = c;
        state.currentId = c.start;
        state.steps = 0;
        state.health = "critical";
        setBackground(c.cover);
        renderIntro();
    }

    function renderIntro() {
        const c = state.character;
        const s = screen();
        const wrap = el("div", "intro");

        const head = el("div", "intro-head");
        head.appendChild(el("p", "intro-line", c.line));
        head.appendChild(el("h2", "intro-name", c.name));
        wrap.appendChild(head);

        const p = el("div", "info-block");
        p.appendChild(el("p", "info-title", "他的视角"));
        p.appendChild(el("p", "info-text", c.perspective));
        wrap.appendChild(p);


        const actions = el("div", "actions");
        const start = button("走入他的路");
        start.addEventListener("click", renderScene);
        const back = button("换一个角色", "btn-ghost");
        back.addEventListener("click", goHome);
        actions.appendChild(start);
        actions.appendChild(back);
        wrap.appendChild(actions);

        s.appendChild(wrap);
    }

    function renderScene() {
        const c = state.character;
        const scene = c.scenes[state.currentId];
        setBackground(scene.background);

        const s = screen();

        const top = el("div", "scene-top");
        top.appendChild(el("span", "who", c.line + " · " + c.name));
        top.appendChild(el("span", "count", scene.choices ? ("第 " + (state.steps + 1) + " 个抉择") : "承"));
        s.appendChild(top);

        s.appendChild(el("p", "scene-text", scene.text));

        if (scene.choices) {
            const choices = el("div", "choices");
            scene.choices.forEach(function (choice, i) {
                const node = el("button", "choice");
                node.setAttribute("data-mark", MARK[i] || "·");
                node.innerHTML = choice.text;
                node.addEventListener("click", function () { applyChoice(choice); });
                choices.appendChild(node);
            });
            s.appendChild(choices);
        } else {
            const actions = el("div", "actions");
            const next = button("继续");
            next.addEventListener("click", function () { advance(scene.next); });
            actions.appendChild(next);
            s.appendChild(actions);
        }
    }

    function applyChoice(choice) {
        state.steps += 1;
        if (choice.health) {
            state.health = choice.health;
        }
        renderReply(choice);
    }

    function renderReply(choice) {
        const c = state.character;
        const scene = c.scenes[state.currentId];
        setBackground(scene.background);

        const s = screen();
        s.appendChild(el("span", "feedback-mark", "你的选择"));
        s.appendChild(el("p", "feedback-text", choice.reply || ""));

        if (choice.health) {
            s.appendChild(el("p", "health-change", "【身体状态变化：" + (HEALTH_LABEL[choice.health] || choice.health) + "】"));
        }

        const actions = el("div", "actions");
        const node = button("继续");
        node.addEventListener("click", function () { advance(choice.next); });
        actions.appendChild(node);
        s.appendChild(actions);
    }

    function advance(nextId) {
        const c = state.character;
        if (c.endings[nextId]) {
            renderEnding(nextId);
            return;
        }
        state.currentId = nextId;
        renderScene();
    }

    function renderEnding(endingKey) {
        const c = state.character;
        const ending = c.endings[endingKey];

        if (!state.unlocked[c.id]) state.unlocked[c.id] = {};
        state.unlocked[c.id][endingKey] = true;

        setBackground(ending.background);

        const s = screen();
        const wrap = el("div", "ending-wrap");

        wrap.appendChild(el("p", "ending-kicker", c.line + " · 结局"));
        wrap.appendChild(el("h2", "ending-title", ending.title));
        wrap.appendChild(el("p", "ending-text", ending.text));

        const actions = el("div", "actions");
        const again = button("重走这一条线");
        again.addEventListener("click", function () { openIntro(c); });
        const other = button("换一个角色", "btn-ghost");
        other.addEventListener("click", goHome);
        actions.appendChild(again);
        actions.appendChild(other);
        wrap.appendChild(actions);

        const got = unlockedCount(c.id);
        const msg = got >= ENDING_TOTAL
            ? "本条线 " + ENDING_TOTAL + " 个结局已全部解锁。"
            : "本条线已解锁 " + got + " / " + ENDING_TOTAL + " 个结局，还有别的走法。";
        wrap.appendChild(el("p", "collect-note", msg));

        if (got >= ENDING_TOTAL) {
            const reveal = el("div", "info-block blind reveal");
            reveal.appendChild(el("p", "info-title", "走遍所有结局之后，你终于看清——"));
            reveal.appendChild(el("p", "info-text", c.blindspot));
            wrap.appendChild(reveal);
        }

        s.appendChild(wrap);
    }

    goHome();
})();
