const MESSAGE_TYPE = "VITE_AUTO_HEIGHT";

/* =========================================
   MEASURE ACTUAL PAGE CONTENT
========================================= */

function getContentHeight() {
  const root = document.getElementById("root");

  if (!root) {
    return 0;
  }

  const page = root.querySelector(".site-wrapper");
  const heights = [0];

  /*
    Measure the actual Gift Cards
    page container.
  */

  if (page) {
    const rect = page.getBoundingClientRect();

    heights.push(
      page.scrollHeight,
      page.offsetHeight,
      rect.height,
      rect.bottom + window.scrollY
    );
  }

  /*
    Also measure the React root.

    Avoid using body.scrollHeight
    or documentElement.scrollHeight
    because those values can include
    the iframe's existing height.

    That could prevent the embed
    from shrinking correctly.
  */

  const rootRect = root.getBoundingClientRect();

  heights.push(
    root.scrollHeight,
    root.offsetHeight,
    rootRect.height,
    rootRect.bottom + window.scrollY
  );

  return Math.ceil(Math.max(...heights));
}

/* =========================================
   INITIALIZE WIX AUTO-HEIGHT
========================================= */

export function initWixAutoHeight() {
  /*
    Only activate auto-height when
    the page is embedded in an iframe.
  */

  if (
    typeof window === "undefined" ||
    window.parent === window
  ) {
    return;
  }

  const root = document.getElementById("root");

  if (!root) {
    return;
  }

  let lastHeight = 0;
  let lastViewportWidth = window.innerWidth;

  let animationFrame = null;
  let forceNextMeasurement = false;
  let disposed = false;

  const timeoutIds = new Set();

  /* =========================================
     SEND HEIGHT TO WIX
  ========================================= */

  const sendHeight = (force = false) => {
    if (disposed) {
      return;
    }

    if (force === true) {
      forceNextMeasurement = true;
    }

    /*
      Combine multiple layout events
      into a single measurement per
      animation frame.
    */

    if (animationFrame !== null) {
      return;
    }

    animationFrame = window.requestAnimationFrame(() => {
      animationFrame = null;

      const shouldForce = forceNextMeasurement;

      forceNextMeasurement = false;

      const height = getContentHeight();

      /*
        Ignore invalid measurements
        or incomplete initial renders.
      */

      if (
        !Number.isFinite(height) ||
        height < 100 ||
        height > 30000
      ) {
        return;
      }

      /*
        Avoid sending duplicate heights
        unless a forced measurement
        has been requested.
      */

      if (
        !shouldForce &&
        height === lastHeight
      ) {
        return;
      }

      lastHeight = height;

      window.parent.postMessage(
        {
          type: MESSAGE_TYPE,
          height,
          pathname: window.location.pathname,
        },
        "*"
      );
    });
  };

  /* =========================================
     ADDITIONAL MEASUREMENTS
  ========================================= */

  const clearMeasurements = () => {
    timeoutIds.forEach((id) => {
      window.clearTimeout(id);
    });

    timeoutIds.clear();
  };

  const scheduleMeasurements = () => {
    if (disposed) {
      return;
    }

    clearMeasurements();

    sendHeight(true);

    [
      50,
      100,
      250,
      500,
      750,
      1000,
      1500,
      2500,
    ].forEach((delay) => {
      const timeoutId = window.setTimeout(() => {
        timeoutIds.delete(timeoutId);

        sendHeight(true);
      }, delay);

      timeoutIds.add(timeoutId);
    });
  };

  /* =========================================
     RESIZE OBSERVER
  ========================================= */

  /*
    Automatically detect changes to:

    - Hero section height
    - Gift card graphic sizing
    - Benefit cards stacking
    - Valid For list wrapping
    - Purchase section height
    - Text wrapping
    - Responsive layout changes
  */

  const resizeObserver = new ResizeObserver(() => {
    sendHeight();
  });

  resizeObserver.observe(root);

  /*
    The React page may not exist yet
    when this helper first initializes.

    Observe it as soon as React
    finishes rendering.
  */

  let observedPage = null;

  const observePage = () => {
    const page = root.querySelector(".site-wrapper");

    if (page === observedPage) {
      return;
    }

    if (observedPage) {
      resizeObserver.unobserve(observedPage);
    }

    observedPage = page;

    if (observedPage) {
      resizeObserver.observe(observedPage);
    }
  };

  observePage();

  /* =========================================
     MUTATION OBSERVER
  ========================================= */

  /*
    Detect React rendering and
    subsequent content changes.
  */

  const mutationObserver = new MutationObserver(() => {
    observePage();

    sendHeight();
  });

  mutationObserver.observe(root, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,

    attributeFilter: [
      "class",
      "style",
      "src",
      "hidden",
      "open",
    ],
  });

  /* =========================================
     RESPONSIVE VIEWPORT CHANGES
  ========================================= */

  const handleResize = () => {
    const currentWidth = window.innerWidth;

    /*
      Only restart the full measurement
      sequence when the viewport width
      changes.

      Wix changing the iframe height
      also triggers a resize event.

      This prevents unnecessary
      repeated measurement sequences.
    */

    if (currentWidth !== lastViewportWidth) {
      lastViewportWidth = currentWidth;

      scheduleMeasurements();
    } else {
      sendHeight();
    }
  };

  const handleOrientationChange = () => {
    lastViewportWidth = window.innerWidth;

    scheduleMeasurements();
  };

  window.addEventListener(
    "resize",
    handleResize
  );

  window.addEventListener(
    "orientationchange",
    handleOrientationChange
  );

  /* =========================================
     IMAGE LOADING
  ========================================= */

  /*
    Recalculate after images load,
    including the gift card artwork.

    Capture these events even if
    React renders the images after
    this helper has initialized.
  */

  const handleMediaLoad = (event) => {
    if (
      event.target instanceof HTMLImageElement ||
      event.target instanceof HTMLVideoElement
    ) {
      sendHeight();
    }
  };

  root.addEventListener(
    "load",
    handleMediaLoad,
    true
  );

  root.addEventListener(
    "error",
    handleMediaLoad,
    true
  );

  root.addEventListener(
    "loadedmetadata",
    handleMediaLoad,
    true
  );

  /* =========================================
     FONT LOADING
  ========================================= */

  /*
    Barlow Condensed, Inter, and Oswald
    are loaded through Google Fonts.

    Recalculate the content height
    once those fonts finish loading.
  */

  const handleFontsLoaded = () => {
    sendHeight(true);
  };

  if (document.fonts) {
    document.fonts.ready
      .then(handleFontsLoaded)
      .catch(() => {});

    document.fonts.addEventListener(
      "loadingdone",
      handleFontsLoaded
    );
  }

  /* =========================================
     ANIMATION AND TRANSITION EVENTS
  ========================================= */

  const handleAnimationEnd = () => {
    sendHeight();
  };

  root.addEventListener(
    "animationend",
    handleAnimationEnd
  );

  root.addEventListener(
    "transitionend",
    handleAnimationEnd
  );

  /* =========================================
     WINDOW LOAD
  ========================================= */

  const handleWindowLoad = () => {
    scheduleMeasurements();
  };

  window.addEventListener(
    "load",
    handleWindowLoad
  );

  /* =========================================
     INITIAL MEASUREMENTS
  ========================================= */

  scheduleMeasurements();

  /* =========================================
     CLEANUP
  ========================================= */

  return () => {
    disposed = true;

    resizeObserver.disconnect();
    mutationObserver.disconnect();

    clearMeasurements();

    window.removeEventListener(
      "resize",
      handleResize
    );

    window.removeEventListener(
      "orientationchange",
      handleOrientationChange
    );

    window.removeEventListener(
      "load",
      handleWindowLoad
    );

    root.removeEventListener(
      "load",
      handleMediaLoad,
      true
    );

    root.removeEventListener(
      "error",
      handleMediaLoad,
      true
    );

    root.removeEventListener(
      "loadedmetadata",
      handleMediaLoad,
      true
    );

    root.removeEventListener(
      "animationend",
      handleAnimationEnd
    );

    root.removeEventListener(
      "transitionend",
      handleAnimationEnd
    );

    if (document.fonts) {
      document.fonts.removeEventListener(
        "loadingdone",
        handleFontsLoaded
      );
    }

    if (animationFrame !== null) {
      window.cancelAnimationFrame(animationFrame);
    }
  };
}