(function () {
  const page = document.getElementById("page");
  const content = window.PAGE_CONTENT || { background: "#F8F3EC", objects: [] };

  function makeObject(item, editable = false) {
    const element = document.createElement("div");
    element.className = `page-object ${item.type}-object`;
    element.dataset.objectId = item.id;
    element.style.left = `${item.x}%`;
    element.style.top = `${item.y}px`;
    element.style.width = `${item.width}px`;
    element.style.zIndex = item.z || 1;
    element.style.transform = `rotate(${item.rotation || 0}deg)`;

    if (item.type === "text") {
      element.textContent = item.text || "";
      element.style.fontSize = `${item.fontSize || 18}px`;
      element.style.fontFamily = item.fontFamily || "Georgia, serif";
      element.style.color = item.color || "#493326";
      element.style.textAlign = item.align || "left";
      element.style.fontWeight = item.bold ? "bold" : "normal";
      element.style.fontStyle = item.italic ? "italic" : "normal";
      element.style.whiteSpace = "pre-wrap";
      element.style.overflowWrap = "anywhere";
    } else {
      const image = document.createElement("img");
      image.src = item.src;
      image.alt = item.alt || "";
      image.draggable = false;
      element.appendChild(image);

    }

    if (editable) element.classList.add("is-editable");
    return element;
  }

  window.renderGreeting = function (objects) {
    page.replaceChildren();
    page.style.backgroundColor = content.background || "#F8F3EC";
    [...objects].sort((a, b) => (a.z || 1) - (b.z || 1)).forEach(item => {
      page.appendChild(makeObject(item, Boolean(window.GREETING_EDITOR)));
    });
  };

  window.renderGreeting(content.objects || []);
})();
