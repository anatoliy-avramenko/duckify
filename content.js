const DUCK_RE = /\bduck\b/gi;

function replaceInNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (DUCK_RE.test(node.nodeValue)) {
      node.nodeValue = node.nodeValue.replace(DUCK_RE, "🦆");
    }
  } else if (
    node.nodeType === Node.ELEMENT_NODE &&
    node.nodeName !== "SCRIPT" &&
    node.nodeName !== "STYLE" &&
    node.nodeName !== "TEXTAREA" &&
    node.nodeName !== "INPUT"
  ) {
    node.childNodes.forEach(replaceInNode);
  }
}

replaceInNode(document.body);
