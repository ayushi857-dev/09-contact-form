    const form = document.getElementById("form");
    const btn = document.getElementById("submit");
    const msg = document.getElementById("message");

    const rules = {
      name: v => v.trim().length >= 2 ? "" : "Please enter your name",
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter a valid email",
      topic: v => v ? "" : "Please pick a topic",
      message: v => v.trim().length >= 10 ? "" : "Message must be at least 10 characters",
    };

    function getValue(key) {
      return document.getElementById(key).value;
    }

    function validateField(key, show = true) {
      const wrap = document.querySelector(`[data-f="${key}"]`);
      const err = rules[key](getValue(key));
      if (show) {
        wrap.classList.toggle("bad", !!err);
        wrap.querySelector(".err").textContent = err;
      }
      return !err;
    }

    Object.keys(rules).forEach(key => {
      const el = document.getElementById(key);
      el.addEventListener(el.tagName === "SELECT" ? "change" : "blur", () => validateField(key));
      el.addEventListener("input", () => {
        if (document.querySelector(`[data-f="${key}"]`).classList.contains("bad")) validateField(key);
      });
    });

    msg.addEventListener("input", () => {
      document.getElementById("count").textContent = `${msg.value.length} / 500`;
    });

    function toast(text, bad = false) {
      document.querySelectorAll(".toast").forEach(t => t.remove());
      const t = document.createElement("div");
      t.className = "toast" + (bad ? " bad" : "");
      t.textContent = text;
      document.body.appendChild(t);
      setTimeout(() => t.remove(), 2800);
    }

    form.addEventListener("submit", e => {
      e.preventDefault();
      const valid = Object.keys(rules).map(k => validateField(k)).every(Boolean);
      if (!valid) {
        toast("Please fix the highlighted fields", true);
        document.querySelector(".field.bad input, .field.bad textarea, .field.bad select")?.focus();
        return;
      }
      btn.disabled = true;
      btn.innerHTML = `<span class="spinner"></span>Sending...`;
      // Simulated send (no backend). Replace with fetch() to your API.
      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = "Send message";
        form.reset();
        document.getElementById("count").textContent = "0 / 500";
        document.querySelectorAll(".field").forEach(f => f.classList.remove("bad"));
        toast("Message sent! We'll get back to you soon 🎉");
      }, 1400);
    });
  
