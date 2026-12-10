/* Draw each horizontal rope around its suspension points. */

(function () {
  const NS = "http://www.w3.org/2000/svg";
  const clamp = (number, minimum, maximum) =>
    Math.max(minimum, Math.min(maximum, number));

  function ropePath(width, loads) {
    const points = [
      ...new Set(
        loads.map((x) =>
          Math.round(clamp(x, 34, width - 34))
        )
      )
    ].sort((a, b) => a - b);

    if (!points.length) {
      return `M -8 7 L ${width / 2} 34 L ${width + 8} 7`;
    }

    if (points.length === 1) {
      const x = points[0];
      return `M -8 7 L ${x} 34 L ${width + 8} 7`;
    }

    const first = points[0];
    const second = points[points.length - 1];
    const middle = (first + second) / 2;

    return `M -8 7 L ${first} 30 L ${middle} 34 L ${second} 30 L ${width + 8} 7`;
  }

  function draw() {
    document.querySelectorAll(".beam").forEach((beam) => {
      const beamBox = beam.getBoundingClientRect();
      const owner = beam.parentElement;
      let anchors = [];

      if (owner.classList.contains("hero")) {
        anchors = [
          ...owner.querySelectorAll(".tw-wrap > .rope")
        ];
      } else {
        const nextElement = beam.nextElementSibling;

        if (
          nextElement &&
          nextElement.classList.contains("hang")
        ) {
          anchors = [
            nextElement.querySelector(":scope > .rope")
          ];
        }

        if (
          nextElement &&
          nextElement.classList.contains("dual-rig")
        ) {
          anchors = [
            ...nextElement.querySelectorAll(
              ":scope > .hang > .rope"
            )
          ];
        }
      }

      const loads = anchors
        .filter(Boolean)
        .map((element) => {
          const rectangle = element.getBoundingClientRect();

          return (
            rectangle.left +
            rectangle.width / 2 -
            beamBox.left
          );
        });

      const svg = document.createElementNS(NS, "svg");

      svg.setAttribute(
        "viewBox",
        `0 0 ${Math.max(1, beamBox.width)} 38`
      );
      svg.setAttribute("preserveAspectRatio", "none");
      svg.setAttribute("aria-hidden", "true");

      [
        "rope-shadow",
        "rope-base",
        "rope-fibre"
      ].forEach((className) => {
        const path = document.createElementNS(NS, "path");

        path.setAttribute("class", className);
        path.setAttribute(
          "d",
          ropePath(beamBox.width, loads)
        );

        svg.appendChild(path);
      });

      beam.replaceChildren(svg);
    });
  }

  let animationFrame;

  const schedule = () => {
    cancelAnimationFrame(animationFrame);
    animationFrame = requestAnimationFrame(draw);
  };

  addEventListener("resize", schedule);
  addEventListener("load", schedule);

  schedule();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(schedule);
  }
})();

/* Pause title movement while it is outside the viewport. */

(function () {
  const element = document.querySelector(".hero .sway");

  if (
    !element ||
    !("IntersectionObserver" in window)
  ) {
    return;
  }

  new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        element.classList.toggle(
          "paused",
          !entry.isIntersecting
        );

        element.style.willChange =
          entry.isIntersecting
            ? "transform"
            : "auto";
      });
    },
    {
      rootMargin: "80px 0px"
    }
  ).observe(element);
})();

/* Footer auto-scroll and dragging. */

(function () {
  const wrapper = document.getElementById("tw");
  const track = document.getElementById("tk");
  const originalItems = [...track.children];
  const itemCount = originalItems.length;

  for (let group = 0; group < 2; group++) {
    originalItems.forEach((element) => {
      const clone = element.cloneNode(true);

      clone.setAttribute("aria-hidden", "true");
      clone.tabIndex = -1;
      track.appendChild(clone);
    });
  }

  let position = 0;
  let cycleWidth = 0;
  let dragging = false;
  let startX = 0;
  let startPosition = 0;
  let moved = false;

  let visible =
    !("IntersectionObserver" in window);

  let animationFrame = 0;

  const measure = () => {
    cycleWidth =
      track.children[itemCount].offsetLeft -
      track.children[0].offsetLeft;
  };

  const wrap = () => {
    if (cycleWidth <= 0) {
      return;
    }

    if (position <= -cycleWidth) {
      position += cycleWidth;
    }

    if (position > 0) {
      position -= cycleWidth;
    }
  };

  const draw = () => {
    track.style.transform =
      `translateX(${position}px)`;
  };

  const frame = () => {
    if (!visible || document.hidden) {
      animationFrame = 0;
      track.style.willChange = "auto";
      return;
    }

    if (!dragging) {
      position -= .6;
      wrap();
      draw();
    }

    animationFrame = requestAnimationFrame(frame);
  };

  const start = () => {
    if (
      !animationFrame &&
      visible &&
      !document.hidden
    ) {
      track.style.willChange = "transform";
      animationFrame = requestAnimationFrame(frame);
    }
  };

  measure();

  addEventListener("resize", measure);
  addEventListener("load", measure);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measure);
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        visible = entry.isIntersecting;

        if (visible) {
          start();
        } else if (animationFrame) {
          cancelAnimationFrame(animationFrame);
          animationFrame = 0;
          track.style.willChange = "auto";
        }
      });
    }).observe(wrapper);
  } else {
    start();
  }

  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden && animationFrame) {
        cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        track.style.willChange = "auto";
      } else {
        start();
      }
    }
  );

  const dragStart = (x) => {
    dragging = true;
    moved = false;
    startX = x;
    startPosition = position;
    wrapper.classList.add("d");
  };

  const dragMove = (x) => {
    if (!dragging) {
      return;
    }

    if (Math.abs(x - startX) > 3) {
      moved = true;
    }

    position = startPosition + x - startX;

    wrap();
    draw();
  };

  const dragEnd = () => {
    dragging = false;
    wrapper.classList.remove("d");
  };

  wrapper.addEventListener("mousedown", (event) => {
    dragStart(event.clientX);
    event.preventDefault();
  });

  addEventListener("mousemove", (event) => {
    dragMove(event.clientX);
  });

  addEventListener("mouseup", dragEnd);

  wrapper.addEventListener(
    "touchstart",
    (event) => {
      dragStart(event.touches[0].clientX);
    },
    {
      passive: true
    }
  );

  wrapper.addEventListener(
    "touchmove",
    (event) => {
      dragMove(event.touches[0].clientX);
    },
    {
      passive: true
    }
  );

  wrapper.addEventListener("touchend", dragEnd);
  wrapper.addEventListener("touchcancel", dragEnd);

  wrapper.addEventListener(
    "click",
    (event) => {
      if (moved) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    true
  );
})();

/* Contribution popup. */

(function () {
  const overlay = document.getElementById("ov");
  let timer;

  const show = () => {
    overlay.style.display = "flex";
  };

  const hide = () => {
    overlay.style.display = "none";
    clearTimeout(timer);
    timer = setTimeout(show, 180000);
  };

  timer = setTimeout(show, 240000);

  document
    .getElementById("x")
    .addEventListener("click", hide);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      hide();
    }
  });

  addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      overlay.style.display === "flex"
    ) {
      hide();
    }
  });
})();
