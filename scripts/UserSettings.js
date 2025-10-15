function applyUserSetttings() {
    var lightMode = localStorage.getItem("LightMode");
    var fontSize = localStorage.getItem("FontSize");
    var body = document.body;
    if (lightMode === "On") {
    body.classList.toggle("light-mode");
    }
    body.classList.add("font-size-" + fontSize);
}