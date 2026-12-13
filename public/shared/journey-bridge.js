(function () {
  var sent = false;

  function isEmbedded() {
    return Boolean(window.parent && window.parent !== window);
  }

  function next(stageId) {
    if (sent || !isEmbedded()) return false;
    sent = true;
    try {
      window.parent.postMessage(
        { type: 'journey:next', from: stageId },
        window.location.origin
      );
      return true;
    } catch (err) {
      sent = false;
      return false;
    }
  }

  window.JourneyBridge = {
    next: next,
    isEmbedded: isEmbedded
  };
})();
